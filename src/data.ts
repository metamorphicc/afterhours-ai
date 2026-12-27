export type Topic =
  'Foundations' | 'Agents' | 'LLMs' | 'ML engineering' | 'Audio'
export type Course = {
  id: string
  title: string
  provider: string
  mark: string
  topic: Topic
  level: 'Start here' | 'Some Python' | 'Go deeper'
  format: string
  hours: number
  description: string
  outcome: string
  prerequisites: string
  catch: string
  url: string
  art: 'orbit' | 'wave' | 'grid' | 'flow'
  tint: string
}
export const checked = '27 December 2026'
export const courses: Course[] = [
  {
    id: 'hf-agents',
    title: 'Build your first AI agent',
    provider: 'Hugging Face',
    mark: 'HF',
    topic: 'Agents',
    level: 'Some Python',
    format: 'Lessons + projects',
    hours: 18,
    description:
      'Tools, memory and actions. Learn the loop, then build an agent you can evaluate.',
    outcome: 'An agent with tool calls and a benchmark evaluation.',
    prerequisites: 'Python basics and a working knowledge of prompting.',
    catch:
      'Learning material is free. Some hosted models and inference services may cost extra. A free account is needed for hosted assignments.',
    url: 'https://huggingface.co/learn/agents-course/unit0/introduction',
    art: 'orbit',
    tint: 'peach',
  },
  {
    id: 'ms-gen',
    title: 'Generative AI, from the ground up',
    provider: 'Microsoft',
    mark: 'MS',
    topic: 'LLMs',
    level: 'Start here',
    format: 'Open curriculum',
    hours: 24,
    description:
      'Understand prompts, retrieval and app building through an open, code-first curriculum.',
    outcome: 'A small generative AI app with a documented retrieval workflow.',
    prerequisites: 'Basic coding is useful for the build lessons.',
    catch:
      'The curriculum is free. Cloud and API usage for exercises may incur charges. Use local alternatives where supported.',
    url: 'https://github.com/microsoft/generative-ai-for-beginners',
    art: 'grid',
    tint: 'lilac',
  },
  {
    id: 'fastai',
    title: 'Practical deep learning for coders',
    provider: 'fast.ai',
    mark: 'fa',
    topic: 'ML engineering',
    level: 'Some Python',
    format: 'Videos + notebooks',
    hours: 32,
    description:
      'Start with a working model. Go back through the decisions that make it work.',
    outcome: 'An image classifier, a training notebook and a small deployment.',
    prerequisites: 'Some Python experience and high-school mathematics.',
    catch:
      'Course videos and notebooks are free. GPU hosting may have limits or cost extra. This is the 2022 course, with a follow-on part available.',
    url: 'https://course.fast.ai/',
    art: 'wave',
    tint: 'sage',
  },
  {
    id: 'kaggle-python',
    title: 'Python for your first notebook',
    provider: 'Kaggle',
    mark: 'K',
    topic: 'Foundations',
    level: 'Start here',
    format: 'Interactive exercises',
    hours: 5,
    description:
      'Functions, lists and the little bits of Python you need before opening an ML notebook.',
    outcome:
      'A notebook that loads records, transforms them and explains the result.',
    prerequisites: 'No prior Python required.',
    catch:
      'Free learning material. A Kaggle account is required to save work and complete exercises.',
    url: 'https://www.kaggle.com/learn/python',
    art: 'flow',
    tint: 'sand',
  },
  {
    id: 'kaggle-ml',
    title: 'Your first machine learning model',
    provider: 'Kaggle',
    mark: 'K',
    topic: 'Foundations',
    level: 'Some Python',
    format: 'Interactive exercises',
    hours: 4,
    description:
      'Fit a model, measure validation error and see why a better training score can fool you.',
    outcome: 'A validated tabular prediction model and a baseline comparison.',
    prerequisites:
      'Python basics. Take the Python micro-course first if needed.',
    catch: 'Kaggle Learn is free. Sign in to run and submit the exercises.',
    url: 'https://www.kaggle.com/learn/intro-to-machine-learning',
    art: 'grid',
    tint: 'sky',
  },
  {
    id: 'google-ml',
    title: 'Machine Learning Crash Course',
    provider: 'Google',
    mark: 'G',
    topic: 'Foundations',
    level: 'Some Python',
    format: 'Lessons + exercises',
    hours: 16,
    description:
      'Regression, classification and data. A practical grounding before choosing a framework.',
    outcome:
      'A model evaluation worksheet covering loss, precision and recall.',
    prerequisites: 'Python, algebra and familiarity with arrays or tables.',
    catch:
      'The course material is publicly available. Interactive exercises may use hosted notebooks and require sign-in.',
    url: 'https://developers.google.com/machine-learning/crash-course',
    art: 'orbit',
    tint: 'sage',
  },
  {
    id: 'hf-llm',
    title: 'Inside a language model',
    provider: 'Hugging Face',
    mark: 'HF',
    topic: 'LLMs',
    level: 'Some Python',
    format: 'Lessons + notebooks',
    hours: 30,
    description:
      'Tokenizers, datasets and Transformers. Follow the path from text to a model you can use.',
    outcome:
      'A text-processing pipeline with a model card and evaluation notes.',
    prerequisites: 'Good Python knowledge. Introductory deep learning helps.',
    catch:
      'Course content is free. Training and inference hardware may cost extra. Start with the small examples.',
    url: 'https://huggingface.co/learn/llm-course/chapter1/1',
    art: 'wave',
    tint: 'lilac',
  },
  {
    id: 'hf-mcp',
    title: 'Give your agent real tools',
    provider: 'Hugging Face',
    mark: 'HF',
    topic: 'Agents',
    level: 'Some Python',
    format: 'Lessons + projects',
    hours: 10,
    description:
      'Learn Model Context Protocol and connect an AI application to a tool server.',
    outcome: 'A small MCP server with a narrow, documented tool interface.',
    prerequisites: 'Python or JavaScript basics and familiarity with LLMs.',
    catch:
      'Reading is free. Hosted deployments and model providers have their own usage limits and pricing.',
    url: 'https://huggingface.co/learn/mcp-course/unit0/introduction',
    art: 'flow',
    tint: 'sky',
  },
  {
    id: 'ms-agents',
    title: 'Agent patterns you can build on',
    provider: 'Microsoft',
    mark: 'MS',
    topic: 'Agents',
    level: 'Some Python',
    format: 'Open curriculum',
    hours: 24,
    description:
      'Compare agent designs, tool use and orchestration through runnable examples.',
    outcome: 'A tool-using assistant with explicit handoffs and a failure log.',
    prerequisites: 'Python, a little API experience and LLM fundamentals.',
    catch:
      'The open curriculum is free. Example cloud services and model API calls can cost money.',
    url: 'https://github.com/microsoft/ai-agents-for-beginners',
    art: 'orbit',
    tint: 'sand',
  },
  {
    id: 'fsdl',
    title: 'Ship the whole ML system',
    provider: 'Full Stack Deep Learning',
    mark: 'FS',
    topic: 'ML engineering',
    level: 'Go deeper',
    format: 'Lectures + labs',
    hours: 36,
    description:
      'Move beyond the notebook. Learn experiment tracking, deployment, testing and monitoring.',
    outcome:
      'A documented training-to-serving pipeline with monitoring checks.',
    prerequisites: 'Train a neural network and write Python comfortably.',
    catch:
      '2022 lecture and lab material is free. Tools and infrastructure in the labs may have changed or carry usage costs.',
    url: 'https://fullstackdeeplearning.com/course/2022/',
    art: 'flow',
    tint: 'peach',
  },
  {
    id: 'made-ml',
    title: 'Make your model maintainable',
    provider: 'Made With ML',
    mark: 'ML',
    topic: 'ML engineering',
    level: 'Go deeper',
    format: 'Practical handbook',
    hours: 28,
    description:
      'Data, testing, serving and CI. Work through the engineering around the model.',
    outcome:
      'An ML repository with tests, a serving interface and a release checklist.',
    prerequisites: 'Python, basic ML and comfort with the terminal.',
    catch:
      'The public lessons are free. Managed compute and infrastructure used in examples may cost extra.',
    url: 'https://madewithml.com/',
    art: 'grid',
    tint: 'sage',
  },
  {
    id: 'cs50-ai',
    title: 'The algorithms behind AI',
    provider: 'Harvard CS50',
    mark: 'H',
    topic: 'Foundations',
    level: 'Go deeper',
    format: 'Lectures + projects',
    hours: 90,
    description:
      'Search, uncertainty, learning and language. Learn the ideas by implementing them.',
    outcome:
      'A collection of AI projects with written explanations of the algorithms.',
    prerequisites: 'CS50x or at least one year of experience with Python.',
    catch:
      'OpenCourseWare materials are free. Optional verified edX credentials cost money. Submission and feedback may require an account.',
    url: 'https://cs50.harvard.edu/ai/',
    art: 'orbit',
    tint: 'sand',
  },
  {
    id: 'ms-ml',
    title: 'Classical ML, one project at a time',
    provider: 'Microsoft',
    mark: 'MS',
    topic: 'Foundations',
    level: 'Some Python',
    format: 'Open curriculum',
    hours: 40,
    description:
      'Regression, classification, clustering and time series, with practical exercises.',
    outcome:
      'A small portfolio of classical ML notebooks and model comparisons.',
    prerequisites: 'Python basics and familiarity with tables.',
    catch:
      'The curriculum is free and open source. Optional cloud environments have separate terms.',
    url: 'https://github.com/microsoft/ML-For-Beginners',
    art: 'grid',
    tint: 'lilac',
  },
  {
    id: 'hf-audio',
    title: 'Build with speech and audio',
    provider: 'Hugging Face',
    mark: 'HF',
    topic: 'Audio',
    level: 'Some Python',
    format: 'Lessons + notebooks',
    hours: 24,
    description:
      'Audio data, speech recognition and synthesis, built around practical Transformers examples.',
    outcome: 'A speech transcription demo with a documented evaluation sample.',
    prerequisites: 'Python and basic deep learning. The LLM course is helpful.',
    catch:
      'Course material is free. Large audio models and hosted inference can require paid compute.',
    url: 'https://huggingface.co/learn/audio-course/chapter0/introduction',
    art: 'wave',
    tint: 'sky',
  },
]
export const topics: Topic[] = [
  'Foundations',
  'Agents',
  'LLMs',
  'ML engineering',
  'Audio',
]
export const paths = [
  {
    id: 'agents',
    name: 'Agent builder',
    short: 'Make AI do things.',
    description:
      'Start with the model, connect tools, then build a workflow you can inspect.',
    ids: ['ms-gen', 'hf-agents', 'hf-mcp', 'ms-agents'],
    project:
      'Build a research assistant that keeps a source link for every claim and asks before taking an external action.',
  },
  {
    id: 'ml',
    name: 'ML engineer',
    short: 'From notebook to release.',
    description:
      'Learn to train a baseline, measure it and keep it working after deployment.',
    ids: ['kaggle-ml', 'fastai', 'fsdl', 'made-ml'],
    project:
      'Train a small classifier. Compare it to a baseline, add input checks and serve it behind a documented endpoint.',
  },
  {
    id: 'foundations',
    name: 'Starting from zero',
    short: 'Learn the moving parts.',
    description:
      'Get comfortable with Python, data and models before adding more tools.',
    ids: ['kaggle-python', 'kaggle-ml', 'google-ml', 'ms-gen'],
    project:
      'Choose a public dataset. Build a baseline, explain the errors and publish a reproducible notebook.',
  },
]

