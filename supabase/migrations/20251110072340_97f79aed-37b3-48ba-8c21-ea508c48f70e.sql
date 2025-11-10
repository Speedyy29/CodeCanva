-- Create table for storing code recommendations
CREATE TABLE public.code_recommendations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  repository_id UUID NOT NULL REFERENCES public.repositories(id) ON DELETE CASCADE,
  file_path TEXT NOT NULL,
  issue_type TEXT NOT NULL,
  severity TEXT NOT NULL,
  description TEXT NOT NULL,
  current_code TEXT NOT NULL,
  suggested_code TEXT NOT NULL,
  reasoning TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.code_recommendations ENABLE ROW LEVEL SECURITY;

-- Create policies for code_recommendations
CREATE POLICY "Users can view recommendations for their repositories"
ON public.code_recommendations
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.repositories
    WHERE repositories.id = code_recommendations.repository_id
    AND repositories.user_id = auth.uid()
  )
);

CREATE POLICY "Users can insert recommendations for their repositories"
ON public.code_recommendations
FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.repositories
    WHERE repositories.id = code_recommendations.repository_id
    AND repositories.user_id = auth.uid()
  )
);

CREATE POLICY "Users can delete recommendations for their repositories"
ON public.code_recommendations
FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM public.repositories
    WHERE repositories.id = code_recommendations.repository_id
    AND repositories.user_id = auth.uid()
  )
);

-- Create index for faster queries
CREATE INDEX idx_code_recommendations_repository_id ON public.code_recommendations(repository_id);