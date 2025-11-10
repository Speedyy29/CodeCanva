import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { repositoryId } = await req.json();
    
    if (!repositoryId) {
      return new Response(JSON.stringify({ error: 'Repository ID is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const openaiApiKey = Deno.env.get('OPENAI_API_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get repository details
    const { data: repo, error: repoError } = await supabase
      .from('repositories')
      .select('*')
      .eq('id', repositoryId)
      .single();

    if (repoError || !repo) {
      console.error('Repository fetch error:', repoError);
      return new Response(JSON.stringify({ error: 'Repository not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Create a prompt for AI analysis
    const systemPrompt = `You are an expert code quality analyzer. Analyze codebases and provide specific, actionable recommendations for improving code quality, performance, and maintainability.

For each recommendation, provide:
1. file_path: The exact file path that needs changes
2. issue_type: Category (e.g., "Performance", "Code Smell", "Security", "Maintainability", "Best Practices")
3. severity: "critical", "high", "medium", or "low"
4. description: Brief description of the issue (1-2 sentences)
5. current_code: The exact code snippet that has issues
6. suggested_code: The improved version of the code
7. reasoning: Detailed explanation of why this change improves the code

Return ONLY a valid JSON array of recommendations. No markdown, no explanation, just the JSON array.`;

    const userPrompt = `Analyze the "${repo.name}" repository (${repo.full_name}).

Repository details:
- Language: ${repo.language || 'Unknown'}
- Description: ${repo.description || 'No description'}
- URL: ${repo.url}

Based on common code quality patterns for ${repo.language || 'this'} projects, provide 5-8 realistic code quality recommendations. Make them specific to this type of project.

Each recommendation should include realistic file paths (e.g., "src/components/UserService.ts", "api/controllers/AuthController.java") and actual code examples that would appear in a ${repo.language || 'typical'} codebase.

Focus on:
- Performance optimizations
- Code smells and anti-patterns
- Security vulnerabilities
- Maintainability improvements
- Best practices violations

Return as a JSON array of recommendation objects.`;

    console.log('Calling AI for code analysis...');

    // Call Lovable AI
    const aiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('AI API error:', aiResponse.status, errorText);
      
      if (aiResponse.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      if (aiResponse.status === 402) {
        return new Response(JSON.stringify({ error: 'AI credits depleted. Please add credits to continue.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      throw new Error(`AI API error: ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();
    const content = aiData.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('No content in AI response');
    }

    console.log('AI response received, parsing recommendations...');

    // Parse the recommendations
    let recommendations;
    try {
      // Remove markdown code blocks if present
      const cleanedContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      recommendations = JSON.parse(cleanedContent);
    } catch (parseError) {
      console.error('Failed to parse AI response:', content);
      throw new Error('Failed to parse AI recommendations');
    }

    if (!Array.isArray(recommendations)) {
      throw new Error('AI response is not an array');
    }

    console.log(`Storing ${recommendations.length} recommendations...`);

    // Delete old recommendations for this repository
    await supabase
      .from('code_recommendations')
      .delete()
      .eq('repository_id', repositoryId);

    // Store recommendations in database
    const recommendationsToInsert = recommendations.map((rec: Record<string, unknown>) => ({
      repository_id: repositoryId,
      file_path: rec.file_path,
      issue_type: rec.issue_type,
      severity: rec.severity,
      description: rec.description,
      current_code: rec.current_code,
      suggested_code: rec.suggested_code,
      reasoning: rec.reasoning || '',
    }));

    const { error: insertError } = await supabase
      .from('code_recommendations')
      .insert(recommendationsToInsert);

    if (insertError) {
      console.error('Insert error:', insertError);
      throw insertError;
    }

    console.log('Analysis complete!');

    return new Response(
      JSON.stringify({ 
        success: true, 
        count: recommendations.length,
        recommendations: recommendationsToInsert 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in analyze-code function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});