-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- Create trigger function for new users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Create repositories table
CREATE TABLE public.repositories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  github_id BIGINT UNIQUE,
  name TEXT NOT NULL,
  full_name TEXT NOT NULL,
  description TEXT,
  url TEXT NOT NULL,
  language TEXT,
  stars INTEGER DEFAULT 0,
  last_analyzed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.repositories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own repositories"
  ON public.repositories FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own repositories"
  ON public.repositories FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own repositories"
  ON public.repositories FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own repositories"
  ON public.repositories FOR DELETE
  USING (auth.uid() = user_id);

-- Create code_analysis table
CREATE TABLE public.code_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  repository_id UUID NOT NULL REFERENCES public.repositories(id) ON DELETE CASCADE,
  complexity_score INTEGER,
  lines_of_code INTEGER,
  files_count INTEGER,
  classes_count INTEGER,
  methods_count INTEGER,
  tech_debt_score INTEGER,
  insights JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.code_analysis ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view analysis of their repositories"
  ON public.code_analysis FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.repositories
      WHERE repositories.id = code_analysis.repository_id
      AND repositories.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert analysis for their repositories"
  ON public.code_analysis FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.repositories
      WHERE repositories.id = code_analysis.repository_id
      AND repositories.user_id = auth.uid()
    )
  );

-- Create architecture_diagrams table
CREATE TABLE public.architecture_diagrams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  repository_id UUID NOT NULL REFERENCES public.repositories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  nodes JSONB NOT NULL DEFAULT '[]'::jsonb,
  edges JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.architecture_diagrams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view diagrams of their repositories"
  ON public.architecture_diagrams FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.repositories
      WHERE repositories.id = architecture_diagrams.repository_id
      AND repositories.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage diagrams of their repositories"
  ON public.architecture_diagrams FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.repositories
      WHERE repositories.id = architecture_diagrams.repository_id
      AND repositories.user_id = auth.uid()
    )
  );

-- Create indexes for performance
CREATE INDEX idx_repositories_user_id ON public.repositories(user_id);
CREATE INDEX idx_code_analysis_repository_id ON public.code_analysis(repository_id);
CREATE INDEX idx_architecture_diagrams_repository_id ON public.architecture_diagrams(repository_id);