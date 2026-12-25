// Edit everything here. Leave linkedin as '' to hide the link.
export const site = {
  name: 'Muhammad Umar Khan',
  github: 'https://github.com/MUmarKhan02',
  portfolio: 'https://mumarkhan.com',
  linkedin: 'https://www.linkedin.com/in/m-umarkhan/',
  intro: 'An archive of my academic research and independent work in artificial intelligence and machine learning, spanning transfer learning, clustering and data mining, graph neural networks, and applied LLM systems. Each project documents its method, implementation, and results.',
  education: [
    { degree: 'M.S. Computer Science', school: 'Wayne State University', dates: 'January 2025 – August 2026' },
    { degree: 'B.S. Honours Computer Science', detail: 'Software Engineering Specialization', school: 'University of Windsor', dates: 'September 2020 – April 2024' },
  ],
  experience: [
    {
      role: 'Research Assistant',
      org: 'University of Windsor',
      dates: 'April 2023 – November 2024',
      summary: 'Supported a PhD student’s research on superpixel-based graph neural networks for image classification, first as an undergraduate and then after finishing my B.S. in April 2024. I left in November 2024, once my master’s was confirmed for January 2025.',
      points: [
        'Built an image segmentation prototype in Python that partitions images into regions using centroid-based assignment and K-Means color clustering, with Euclidean distance matrices.',
        'Studied and presented a published CNN+GNN superpixel classification paper (SLIC radius graphs, graph attention layers, hybrid loss) and reviewed the authors’ open-source implementation.',
        'Implemented a Keras CNN on MNIST and a 2-layer GCN in PyTorch Geometric on Cora (about 81% test accuracy), with t-SNE visualizations, and documented both in presentations.',
      ],
      project: 'gnn-superpixel-research',
    },
  ],
  skills: [
    { group: 'AI and ML', items: ['Deep Learning (CNN, GCN)', 'Computer Vision', 'Image Segmentation', 'Clustering (K-Means)', 'Feature Engineering', 'RAG', 'Prompt Engineering', 'Model Evaluation', 'TF-IDF'] },
    { group: 'ML libraries', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'NumPy', 'Pandas', 'Matplotlib'] },
    { group: 'AI platforms and models', items: ['Ollama', 'LLaMA 3.2', 'Gemini API', 'Vertex AI (in progress)'] },
    { group: 'Languages', items: ['Python', 'Java', 'SQL', 'JavaScript/TypeScript'] },
    { group: 'Backend and data', items: ['FastAPI', 'Flask', 'REST APIs', 'PostgreSQL'] },
    { group: 'Cloud and DevOps', items: ['Docker', 'Git', 'GitHub Actions', 'CI/CD', 'AWS (Elastic Beanstalk, CloudFront, RDS, S3)', 'Google Colab'] },
  ],

  // Short version: shown in the About section on the home page. Edit freely.
  shortBio: `I’m Muhammad Umar Khan, an AI/ML engineer and researcher focused on deep learning, data mining, and applied LLM systems. My work spans machine learning, clustering and data mining, transfer learning, graph neural networks, and retrieval-augmented generation. This archive documents the projects and methods behind it.`,

  // Full version: shown on the About page.
  bio: `I’m Muhammad Umar Khan, an AI/ML engineer and researcher focused on deep learning, data mining, and applied LLM systems.
  
  I earned my B.S. Honours in Computer Science (Software Engineering Specialization) from the University of Windsor in April 2024 and completed my M.S. in Computer Science at Wayne State University in August 2026.
  
  My interest in machine learning started during my undergraduate research assistantship under Dr. Luis Rueda at the University of Windsor, where I worked on superpixel-based image classification using Convolutional Neural Networks (CNNs) and Graph Neural Networks (GNNs). I built on that foundation through my capstone—combining K-Means clustering and the Apriori algorithm for market basket analysis—and deepened it across graduate coursework and independent experiments.
  
  My work spans machine learning, clustering and data mining, deep learning, transfer learning, GNNs, and retrieval-augmented generation (RAG), with a growing focus on NLP and large language models.
  
  This archive documents my work across AI/ML research, model development, experimentation, and applied software engineering. From technical reports and model evaluations to projects such as MindForge, it serves as an evolving record of the systems I build, the methods I explore, and the knowledge I develop.`,
}
// status: 'experience' = work you have done; 'exploring' = currently learning
export const researchAreas = [
  { title: 'Machine learning', icon: 'Cpu', status: 'experience', note: 'Supervised and unsupervised learning, including a tuned XGBoost model with SHAP explanations, and evaluation against simple baselines with walk-forward tests.' },
  { title: 'Clustering and data mining', icon: 'Shapes', status: 'experience', note: 'K-Means as a pre-filter for Apriori association rule mining on 130K+ records, K-Means color clustering for an image segmentation prototype, and customer segmentation in Churn Copilot.' },
  { title: 'Deep learning', icon: 'Network', status: 'experience', note: 'CNNs and LSTMs: pretrained image classifiers fine-tuned for CIFAR and MRI, LSTM models for price and volatility forecasting, and a Keras CNN on MNIST.' },
  { title: 'Transfer learning', icon: 'Layers', status: 'experience', note: 'Fine-tuning ResNet-50 and EfficientNet-B3 across five layer-freezing depths and three training-data sizes on CIFAR-10, CIFAR-100 and brain tumor MRI.' },
  { title: 'Graph neural networks', icon: 'Boxes', status: 'experience', note: 'Studied a CNN+GNN architecture with SLIC superpixel graphs during research assistant work at the University of Windsor, and implemented a 2-layer GCN on Cora (about 81% test accuracy) and a CNN on MNIST. Unpublished.' },
  { title: 'Retrieval-augmented generation', icon: 'Database', status: 'experience', note: 'TF-IDF retrieval with a local LLaMA 3.2 model in MindForge, and cited retrieval over support tickets in Churn Copilot.' },
  { title: 'Natural language processing', icon: 'Languages', status: 'exploring', note: 'Reading and learning. Hands-on work so far is limited to TF-IDF retrieval and text features, in MindForge and Churn Copilot.' },
  { title: 'Large language models', icon: 'Brain', status: 'exploring', note: 'Reading and learning. Applied use only: a local LLaMA 3.2 in MindForge and a guarded agent in Churn Copilot, evaluated with an offline stub model. No training or live-model evaluation yet.' },
  { title: 'Computer vision', icon: 'Eye', status: 'exploring', note: 'Reading and learning. Hands-on work so far is limited to image classification through transfer learning.' },
]