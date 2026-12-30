// ─────────────────────────────────────────────────────────────
//  Content for the portfolio. Edit here; the pages read this file.
//  null = not available yet (the related button stays hidden).
//  In case-study text: blank lines start a new paragraph,
//  lines starting with "- " become bullet points.
// ─────────────────────────────────────────────────────────────
(function (d) {
  if (typeof module !== 'undefined') module.exports = d;
  else window.PORTFOLIO = d;
})({
  profile: {
    name: 'Prajwal Subedi',
    email: 'prajwalsubedi7b@gmail.com',
    location: 'Dharan, Sunsari, Nepal',
    degree: 'B.E. Computer Engineering',
    college: 'IOE Purwanchal Campus',
    year: 'Final year · graduating 2028',
    status: 'Open to internship opportunities',
    image: '/img/me.jpg',
    resume: '/Prajwal_Subedi_CV.pdf'
  },

  social: {
    github: 'https://github.com/prajwal0756',
    linkedin: 'https://www.linkedin.com/in/prajwal-subedi',
    medium: 'https://medium.com/@datasciencewithprajwal',
    substack: 'https://substack.com/@prajwalsubedi',
    instagram: 'https://www.instagram.com/inflecta.a/',
    youtube: 'https://www.youtube.com/@Inflectaa'
  },

  // Skill tiles shown in the purple skills band. `icon` is a local SVG;
  // `glyph` picks an inline icon from SKILL_GLYPHS in main.js (data | ml | creative).
  skillTiles: [
    { name: 'Python', icon: '/img/skills/python.svg' },
    { name: 'Pandas', icon: '/img/skills/pandas.svg' },
    { name: 'NumPy', icon: '/img/skills/numpy.svg' },
    { name: 'SQL', glyph: 'database', tone: 'data' },
    { name: 'Exploratory Data Analysis', glyph: 'eda', tone: 'data' },
    { name: 'Statistics', glyph: 'statistics', tone: 'data' },
    { name: 'Matplotlib', icon: '/img/skills/matplotlib.svg' },
    { name: 'Seaborn', icon: '/img/skills/seaborn.svg' },
    { name: 'Tableau', icon: '/img/skills/tableau.svg' },
    { name: 'Scikit-learn', icon: '/img/skills/scikitlearn.svg' },
    { name: 'Regression', glyph: 'regression', tone: 'ml' },
    { name: 'Classification', glyph: 'classification', tone: 'ml' },
    { name: 'Feature Engineering', glyph: 'features', tone: 'ml' },
    { name: 'PCA', glyph: 'pca', tone: 'ml' },
    { name: 'Model Evaluation', glyph: 'evaluation', tone: 'ml' },
    { name: 'Deep Learning (foundations)', glyph: 'network', tone: 'ml' },
    { name: 'Git', icon: '/img/skills/git.svg' },
    { name: 'GitHub', icon: '/img/skills/github.svg' },
    { name: 'SQLite', icon: '/img/skills/sqlite.svg' },
    { name: 'MySQL', icon: '/img/skills/mysql.svg' },
    { name: 'Streamlit', icon: '/img/skills/streamlit.svg' },
    { name: 'FastAPI', icon: '/img/skills/fastapi.svg' },
    { name: 'Jupyter Notebook', icon: '/img/skills/jupyter.svg' },
    { name: 'Technical Writing', glyph: 'writing', tone: 'creative' },
    { name: 'Content Creation', glyph: 'video', tone: 'creative' },
    { name: 'Storytelling', glyph: 'story', tone: 'creative' },
    { name: 'DaVinci Resolve', icon: '/img/skills/davinci-resolve.svg' }
  ],

  // icon: chart | spark | code | pen
  skills: [
    {
      icon: 'chart',
      title: 'Data science & analytics',
      items: 'Python, Pandas, NumPy, SQL, Exploratory data analysis, Statistics, Matplotlib, Seaborn, Tableau'
    },
    {
      icon: 'spark',
      title: 'Machine learning & AI',
      items: 'Scikit-learn, Regression, Classification, Feature engineering, PCA, Model evaluation, Deep learning (foundations)'
    },
    {
      icon: 'code',
      title: 'Development & tools',
      items: 'Git, GitHub, SQLite, MySQL, Streamlit, FastAPI, Jupyter Notebook'
    },
    {
      icon: 'pen',
      title: 'Creative & communication',
      items: 'Technical writing, Content creation, Storytelling, DaVinci Resolve'
    }
  ],

  // Order = display order.
  projects: [
    {
      title: 'DocuMind',
      subtitle: 'AI Document Intelligence & Study Assistant',
      category: 'AI application · Generative AI',
      description: 'Turns PDFs, scanned pages and images into summaries, key points and review questions using OCR and Gemini.',
      stack: 'Python, Streamlit, PyMuPDF, EasyOCR, Gemini API',
      art: 3,
      github: 'https://github.com/prajwal0756/DocuMind',
      demo: 'https://documind07.streamlit.app/',
      metrics: [
        ['PDF · PNG · JPG', 'input formats handled'],
        ['Summary · Key points · Q&A', 'outputs per document'],
        ['Live', 'deployed on Streamlit Cloud']
      ],
      figures: [
        { after: 'Methodology', src: '/img/cases/documind-flow.svg', alt: 'DocuMind pipeline diagram: document routed to PyMuPDF or EasyOCR, analysed by Gemini API, returned as study material', caption: 'The DocuMind pipeline: one upload, two extraction paths, three study outputs.' }
      ],
      study: {
        'Project overview': `DocuMind is an AI-powered document intelligence and study assistant. A user uploads a PDF or an image, and DocuMind extracts the text, understands the document with a Generative AI model, and returns structured study material: a concise summary, topic-wise key points and review questions.

The goal was simple: make dense documents such as lecture notes, papers and textbook chapters faster to read and revise from, including documents that are scans or photos rather than machine-readable PDFs.`,
        'Problem statement': `Two problems appear when studying from documents:

- Text extraction breaks on scans and photos. Standard PDF extraction only works on digital PDFs; scanned pages and images need OCR.
- Raw text is not understanding. Even when extraction succeeds, a long document still has to be read, condensed and turned into questions.

DocuMind solves both in one pipeline: extract reliably (including scans), then analyse the extracted text with an LLM so the output is study material, not plain text.`,
        'Motivation': `I built DocuMind to learn how a real Generative AI product is assembled end to end: document handling, an extraction layer that can fall back to OCR, prompt-driven analysis with the Gemini API, and a deployed interface I could actually use for coursework.`,
        'Dataset and data sources': `There is no training dataset: DocuMind applies a pre-trained model. Its inputs are user-supplied documents: digital PDFs, scanned PDFs and images (PNG, JPG, JPEG). PyMuPDF handles machine-readable PDFs, EasyOCR handles scanned pages and images, and the Gemini API supplies the language understanding.`,
        'Methodology': `The pipeline runs in three stages:

- Detect and extract. The app inspects the uploaded file. Digital PDFs are read directly with PyMuPDF. Images go to EasyOCR. Scanned PDFs are first converted to page images with PyMuPDF, then passed to EasyOCR.
- Analyse. The extracted text is sent to a Google Gemini model through the Gemini API with a structured prompt asking for a summary, topic-wise key points and review questions.
- Present. The structured response is rendered in a Streamlit interface so all three outputs are easy to read and revise from.`,
        'Technical architecture': `The Streamlit UI (app.py) calls document_processor.py, which detects the file type and routes it to PyMuPDF or OCR. The extracted text goes to document_analyzer.py, which builds the prompt, calls the Gemini API and parses the response. OCR helpers live in ocr_extractor.py, pdf_extract.py and the scanned-PDF scripts, so each concern stays in its own module.`,
        'Implementation': `app.py handles upload, temporary storage and display. document_processor.py decides the extraction path, and document_analyzer.py owns the Gemini call. The OCR and PDF modules wrap the extraction libraries with a single extract_text interface, so adding a new input type means changing one routing step rather than the whole app.

DocuMind is deployed on Streamlit Community Cloud, so the live demo runs without any local setup.`,
        'Results and evaluation': `DocuMind is live at documind07.streamlit.app and handles digital PDFs, scanned pages and images. On the documents I tested, it consistently produced the three intended outputs: a summary, topic-wise key points and review questions.

Evaluation here is qualitative (does the output help you study the document?). I have not yet benchmarked answer quality against a labelled set; that is listed under next steps.`,
        'Challenges and learnings': `- Scanned documents need a completely different path from digital PDFs; routing on file type is what makes both reliable.
- OCR text is noisier than native PDF text, so prompts have to tolerate imperfect input.
- Long documents need clean extracted text before analysis. With LLMs, garbage in is garbage out.
- Splitting extraction, analysis and UI into separate modules made the app far easier to debug and extend.`,
        'Future improvements': `- Add a document-level Q&A chat so users can ask follow-up questions about one document.
- Cache extracted text per file so re-analysis does not repeat OCR.
- Support multi-document study sets and comparison.
- Build a small benchmark of summaries and questions to evaluate output quality.`
      }
    },
    {
      title: 'Ghumantey',
      subtitle: 'AI Travel Recommendation System',
      category: 'AI product · Minor project',
      description: 'A natural-language travel recommender for Nepal. Ask for a peaceful family trip or an adventure on a budget, and Ghumantey detects the intent and ranks destinations that fit.',
      stack: 'React, Vite, Tailwind, FastAPI, PostgreSQL, Sentence Transformers, Ollama',
      art: 5,
      github: 'https://github.com/prajwal0756/Trip-AI',
      demo: null,
      metrics: [
        ['7', 'intent categories recognised'],
        ['123', 'labelled query examples'],
        ['80%', 'end-to-end success in evaluation']
      ],
      figures: [
        { after: 'Technical architecture', src: '/img/cases/ghumantey-architecture.svg', alt: 'Ghumantey architecture: React frontend on Vercel, FastAPI backend on Render, Neon PostgreSQL, and an AI service reached through a Cloudflare Tunnel', caption: 'How Ghumantey is put together: React on Vercel, FastAPI on Render, Neon PostgreSQL and a dedicated AI service.' },
        { after: 'Dataset and data sources', src: '/img/cases/ghumantey-intent-data.webp', alt: 'Bar chart of the intent training set: Recommendation 39, Activity Search 16, Similar Destination 15, Destination Information 15, Accommodation Search 15, Destination Search 15, Greeting 8 examples', caption: 'The labelled intent set: 123 examples across seven intents.' },
        { after: 'Results and evaluation', src: '/img/cases/ghumantey-intents.webp', alt: 'Precision, recall and F1-score by intent category chart', caption: 'Intent evaluation: search, information, greeting and similar-destination intents are handled cleanly; recommendation and activity search are harder.' },
        { after: 'Results and evaluation', src: '/img/cases/ghumantey-e2e.webp', alt: 'End-to-end evaluation bar chart: API success rate 100 percent, end-to-end success rate 80 percent', caption: 'End-to-end check: every API call succeeded; 80% of recommendation requests returned a successful result.' }
      ],
      study: {
        'Project overview': `Ghumantey is an AI-powered travel recommendation platform for Nepal, built as my minor project. Instead of browsing fixed filters, users ask in plain language, such as “Suggest peaceful places in Nepal for a family trip” or “Recommend adventurous destinations within NPR 10,000”, and the system understands the request, detects what the user wants, and returns ranked destination recommendations.

It is a full-stack product: a React frontend, a FastAPI backend, a Neon PostgreSQL database and a separate Python AI service that runs the NLP and recommendation pipeline.`,
        'Problem statement': `Travel discovery in Nepal is fragmented. Planning a trip means juggling blogs, maps and listings, and most search tools only match keywords or filters. A traveller has to translate a real need, such as “somewhere quiet for a family, not too far from Pokhara”, into filters a search box understands.

Ghumantey flips that: the user describes the trip in natural language, and the system works out the intent, the constraints and the best-matching destinations. Alongside recommendations it also answers destination, activity and accommodation queries.`,
        'Motivation': `I wanted to build something where NLP and recommendation systems meet real users: not a notebook, but a deployed product with authentication, a database and an AI service. Tourism is a domain where Nepal-specific data makes a local project genuinely useful, and a minor project was the right scope to take it from idea to architecture.`,
        'Dataset and data sources': `The platform uses its own Nepal destination dataset: destinations with descriptions, categories, activities, provinces, images and linked homestays, stored in PostgreSQL alongside embedding records. For the intent classifier I created a labelled query set of 123 examples across seven intents: Recommendation (39), Activity Search (16), Similar Destination (15), Destination Information (15), Accommodation Search (15), Destination Search (15) and Greeting (8).`,
        'Methodology': `Each query moves through an NLP pipeline:

- Intent detection. The query is classified into one of seven intents (recommendation, similar destination, destination information, destination search, activity search, accommodation search, greeting) using an LLM with regex and semantic fallbacks.
- Semantic understanding. Sentence Transformers (all-MiniLM-L6-v2) embed the query and destination content so matches are based on meaning, not keywords.
- Recommendation and ranking. Query-based and content-based scoring produce candidate destinations, which are ranked by relevance to the request.
- Response. The backend returns destinations, or the requested destination, activity or accommodation information, to the React client.`,
        'Technical architecture': `React + Vite frontend (Vercel) → FastAPI backend (Render) → Neon PostgreSQL. The backend also talks to a separate FastAPI AI service through a Cloudflare Tunnel. That AI service owns the NLP pipeline, the embedding model and the recommendation engine. Ollama with qwen2.5:3b is integrated for query understanding, with regex and semantic fallbacks when the model is unavailable.`,
        'Implementation': `The repository is split into src/ (React app), backend/ (FastAPI app: auth, destinations, bookings, homestays, favorites, search history and the AI client) and nlp/ plus embedding modules for the recommendation service. Authentication supports both guest and registered users. Evaluation scripts for the intent classifier and the end-to-end flow live alongside the code in backend/ml/intent/evaluation and backend/evaluation.`,
        'Results and evaluation': `On the intent evaluation, most intents are handled cleanly: Destination Search, Destination Information, Greeting and Similar Destination all score strongly. Recommendation is the hardest class (precision ≈ 0.83, recall ≈ 0.62, F1 ≈ 0.71), which makes sense: those queries overlap with activity and destination searches. The end-to-end evaluation recorded a 100% API success rate and an 80% end-to-end success rate for recommendation requests.`,
        'Challenges and learnings': `- Serving the AI model from a laptop was the hardest operational constraint. The Cloudflare Quick Tunnel URL changes on restart, so the backend has to be updated when it does.
- Short, overlapping intents (recommendation vs activity vs destination search) need clearer training examples more than a bigger model.
- Free-tier services sleep; designing graceful fallbacks when the AI service or the LLM is unavailable was essential.
- Separating the AI service from the main backend made it possible to iterate on the NLP pipeline without redeploying the product.`,
        'Future improvements': `- Move the AI service to a permanent cloud host and containerise the deployment.
- Grow the labelled intent dataset and train a lightweight classifier to cut LLM latency and cost.
- Add per-user personalisation from favorites and search history.
- Add multi-day trip planning with stay and activity suggestions.`
      }
    },
    {
      title: 'Telco Customer Churn Prediction',
      subtitle: 'Churn modelling with threshold tuning',
      category: 'Data science & machine learning',
      description: 'Predicting which telecom customers are likely to churn, and tuning the decision threshold for the real cost of a missed churner.',
      stack: 'Python, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, Streamlit',
      art: 0,
      github: 'https://github.com/prajwal0756/Telco-cutomer-churn-prediction',
      demo: null,
      metrics: [
        ['0.85', 'ROC-AUC on the test set'],
        ['0.54 → 0.72', 'churn recall after threshold tuning'],
        ['26.6%', 'customers who churned in the data']
      ],
      figures: [
        { after: 'Methodology', src: '/img/cases/telco-tenure.webp', alt: 'Histogram of tenure months for churned customers, peaking sharply in the first months', caption: 'Churned customers cluster in the first few months of tenure, so churn risk peaks early.' },
        { after: 'Results and evaluation', src: '/img/cases/telco-feature-importance.webp', alt: 'Top 15 feature importance chart: tenure months, total charges and monthly charges are the strongest predictors', caption: 'Top 15 features by importance in the Random Forest: tenure and charges lead.' },
        { after: 'Results and evaluation', src: '/img/cases/telco-roc.webp', alt: 'ROC curve showing model performance above the diagonal baseline', caption: 'ROC curve on the 1,407-row test set: ROC-AUC 0.849.' }
      ],
      study: {
        'Project overview': `A churn prediction project on a telecom customer dataset of 7,043 customers. I explored what separates churners from stayers, built a scikit-learn classification pipeline and wrapped it in a Streamlit interface. The main finding: threshold tuning matters more than squeezing out another point of accuracy: moving the churn threshold from 0.5 to 0.3 raised churn recall from 0.54 to 0.72.`,
        'Problem statement': `About 26.6% of customers in the dataset (1,869 of 7,043) have churned. Retaining a customer is cheaper than acquiring a new one, so the business wants to know which current customers are at risk. A model that predicts “no churn” for everyone would be 80% accurate and completely useless. The real goal is catching churners early with a usable precision/recall balance.`,
        'Motivation': `This was my first end-to-end classification project. I wanted to practise the whole workflow (cleaning, EDA, preprocessing pipelines, evaluation and communication) on a dataset with a real class imbalance and a business question attached.`,
        'Dataset and data sources': `The Telco customer churn dataset: 7,043 customers with demographics (gender, senior citizen, partner, dependents), services (phone, internet, online security, tech support, streaming), account details (tenure, contract, payment method, monthly and total charges) and location. The target is Churn (Yes/No). After cleaning and dropping identifier columns, the data was split into 5,633 training rows and 1,407 test rows.`,
        'Methodology': `The workflow in the notebook:

- Clean and explore. Checked types, missing values and duplicates, dropped irrelevant columns (customer ID, count, country, state), and analysed churn by tenure, contract, charges and internet service.
- Preprocess. A ColumnTransformer inside a scikit-learn Pipeline: OneHotEncoder for categorical columns and passthrough for numeric ones, fitting preprocessing inside the pipeline so it is identical at training and prediction time.
- Train. A RandomForestClassifier was fitted, with feature importances used to explain what drives churn.
- Evaluate. Accuracy, precision, recall, F1 and ROC-AUC on the 1,407-row test set, followed by threshold tuning around the saved pipeline.`,
        'Technical architecture': `Telco_customer_churn_Analysis.ipynb holds the analysis and model-building pipeline; the fitted pipeline is serialised to churn_model.pkl; app.py and app_ui.py wrap it in a Streamlit interface. Because the preprocessor and the model live in one pipeline object, the app takes raw customer fields and reproduces exactly the same encoding used in training.`,
        'Implementation': `The final model is a Random Forest inside the preprocessing pipeline. At the default 0.5 threshold the model reached 79.6% accuracy, ROC-AUC 0.849, and churn-class precision 0.67 / recall 0.54 / F1 0.60.

Lowering the threshold to 0.3 traded some precision (0.58) for recall 0.72 and F1 0.64, the more useful operating point when a missed churner is the expensive mistake. The saved pipeline can score a new customer directly from raw fields.`,
        'Results and evaluation': `Test set: 1,407 customers, 395 of them churners.

- ROC-AUC: 0.849; the model ranks churners above non-churners well.
- Threshold 0.5: churn precision 0.67, recall 0.54, F1 0.60; overall accuracy 0.80.
- Threshold 0.3: churn recall 0.72, precision 0.58, F1 0.64; accuracy 0.77.
- Top drivers by feature importance: tenure, total charges, monthly charges, dependents, two-year contract, fibre-optic internet and electronic-check payment.

The gap between accuracy (80%) and churn recall (54%) at the default threshold is the key insight: for retention targeting, the threshold should follow the business cost of false negatives, not stay at 0.5.`,
        'Challenges and learnings': `- With ~27% churners, accuracy is misleading; precision/recall on the churn class and ROC-AUC tell the real story.
- Leakage-prone identifier columns and raw categorical text had to be handled inside a pipeline; keeping preprocessing in the saved pipeline removed train/serve skew.
- Feature importance made the results explainable: tenure and contract type confirmed what the EDA suggested.
- Threshold tuning is a simple, high-leverage lever when false negatives are expensive.`,
        'Future improvements': `- Try gradient-boosted models (XGBoost / LightGBM) and probability calibration on the same split.
- Choose the threshold from an explicit cost matrix instead of intuition.
- Add cross-validated threshold selection and SHAP explanations to the app.
- Deploy the Streamlit simulator so the model can be tried publicly.`
      }
    },
    {
      title: 'Retail Analytics Pipeline',
      subtitle: 'ETL → SQLite → RFM → dashboard',
      category: 'Data engineering & analytics',
      description: 'An automated ETL → SQLite → RFM pipeline that turns over a million raw retail transactions into KPI reports and a Streamlit dashboard.',
      stack: 'Python, Pandas, SQLite, SQL, Streamlit, Matplotlib',
      art: 1,
      github: 'https://github.com/prajwal0756/retail-analytics-pipeline',
      demo: null,
      metrics: [
        ['824k', 'clean transactions loaded to SQLite'],
        ['5,942', 'customers RFM-segmented'],
        ['56%', 'of revenue comes from 11% Champions']
      ],
      figures: [
        { after: 'Results and evaluation', src: '/img/cases/retail-segments.webp', alt: 'Horizontal bar chart of RFM segments: Champions 56 percent of revenue from 11 percent of customers, Loyal Customers 32 percent, Others 7 percent, At Risk 3 percent, Recent Customers 2 percent', caption: 'Revenue concentration by RFM segment: 38% of customers (Champions + Loyal) generate 88% of revenue.' }
      ],
      study: {
        'Project overview': `Retail Analytics Pipeline is an end-to-end, automated analytics system. It extracts raw sales transactions, cleans and transforms them, loads a structured SQLite warehouse, computes KPIs and RFM customer segments, and publishes the results to a Streamlit dashboard. The whole pipeline runs on a schedule with logging.

On the retail dataset the pipeline loads 824,364 clean transactions into SQLite and scores 5,942 customers: Champions (11% of customers) drive 56% of revenue, while 23% of customers are At Risk and contribute only 3%.`,
        'Problem statement': `Retail managers working from raw CSV exports spend hours each week rebuilding the same sales reports by hand. Manual reporting is slow, error-prone and does not scale. The business needs a repeatable system that cleans incoming transaction data, stores it centrally, computes daily and monthly revenue, top products, country sales and repeat-customer metrics, and surfaces segments worth acting on.`,
        'Motivation': `Analytics only creates value when it runs reliably and reaches decision-makers. I built this project to practise data-engineering fundamentals (ETL design, warehouse modelling, scheduling, logging) and then layer customer analytics (RFM) on top in a dashboard.`,
        'Dataset and data sources': `A transaction-level online retail dataset with Invoice, StockCode, Description, Quantity, InvoiceDate, Price, Customer ID and Country. The ETL layer removes duplicates and cancelled orders (negative quantities), drops rows with missing customer IDs or invalid prices, and derives TotalPrice = Quantity × Price before loading.`,
        'Methodology': `Extract → Transform → Load → Analyse → Report:

- Extract. Load the raw CSV with Pandas (1,067,371 raw rows).
- Transform. Remove duplicate rows, drop cancelled invoices, handle missing customer IDs, parse dates and compute TotalPrice.
- Load. Write the 824,364 cleaned transactions into a SQLite warehouse using a simplified star schema.
- Analyse. SQL and Pandas compute daily and monthly revenue, top 10 products, sales by country, repeat-customer analysis, and RFM (Recency, Frequency, Monetary) scores.
- Report. The scheduler runs ETL and RFM jobs and logs start/end times, rows processed and errors; results feed the Streamlit dashboard and report charts.`,
        'Technical architecture': `src/etl_pipeline.py (extract, transform, load) → data/retail_analytics.db (SQLite) → src/rfm_segmentation.py (scores and segments) → Dashboard/app.py (Streamlit). src/scheduler.py runs the jobs on a timer and writes to logs/scheduler.log, while src/report_generation.py produces the report charts in reports/. src/run_pipeline.py chains the whole run in one command.`,
        'Implementation': `The ETL is idempotent: re-running it rebuilds the warehouse tables from source. The RFM stage scores every customer 1 to 5 on recency, frequency and monetary value, combines the scores and maps them to named segments: Champions, Loyal Customers, At Risk, Recent Customers and Others. The Streamlit dashboard reads the warehouse for KPI views and the RFM table for segment analysis; the report generator writes distribution and revenue charts to reports/.`,
        'Results and evaluation': `RFM on 5,942 customers, 16.6M in total scored revenue:

- Champions: 11% of customers → 56% of revenue.
- Loyal Customers: 27% → 32%.
- Others: 30% → 7%; At Risk: 23% → 3%; Recent Customers: 8% → 2%.

The concentration is the headline: roughly 38% of customers (Champions + Loyal) generate 88% of revenue, so retention and upsell effort belongs there, and the 1,371 At Risk customers are a clear re-engagement list.`,
        'Challenges and learnings': `- Raw transaction data is messy: cancellations, returns, missing customer IDs and duplicates all had to be handled before any metric could be trusted.
- Designing the SQLite schema before writing queries made the reporting layer much simpler.
- RFM scores are relative to the dataset's time window; mixing live data with a static reference date would silently break the recency dimension.
- Scheduling and logging turn a notebook pipeline into an operable system: failures show up in the log instead of going unnoticed.`,
        'Future improvements': `- Orchestrate with Apache Airflow (or Prefect) instead of a lightweight scheduler.
- Containerise the pipeline and dashboard and deploy with a cloud database.
- Add data-quality tests and alerting on failed runs.
- Extend from descriptive RFM to churn and customer-lifetime-value prediction.`
      }
    },
    {
      title: 'Movie Recommendation System',
      subtitle: 'Content-based recommender + Medium walkthrough',
      category: 'Machine learning · Recommendations',
      description: 'A content-based recommender that picks five similar films from TMDB metadata and posters, also explained in a Medium walkthrough.',
      stack: 'Python, Pandas, Scikit-learn, Streamlit, TMDB API',
      art: 4,
      github: 'https://github.com/prajwal0756/Movie-Recommendation-system',
      demo: 'https://movietalk.streamlit.app/',
      article: 'https://medium.com/@datasciencewithprajwal/building-a-movie-recommendation-system-using-machine-learning-and-deploying-it-with-streamlit-5da277df9070',
      metrics: [
        ['Top 5', 'similar movies per query'],
        ['5,000', 'TMDB movies in the feature set'],
        ['Live', 'Streamlit web app']
      ],
      figures: [
        { after: 'Implementation', src: '/img/cases/movie-app.webp', alt: 'Screenshot of the deployed Movie Recommendation Streamlit app showing five recommended movie posters with titles', caption: 'The deployed Streamlit app: five similar movies with posters fetched live from the TMDB API.' }
      ],
      study: {
        'Project overview': `A content-based movie recommendation system, deployed as a Streamlit app. A user picks a movie and the app returns the five most similar films, complete with posters fetched from the TMDB API. The project is also the subject of my Medium article, “Building a Movie Recommendation System Using Machine Learning and Deploying It with Streamlit”.`,
        'Problem statement': `Platforms like Netflix and Amazon personalise what we watch, but the simplest useful question (“if I liked this film, what should I watch next?”) can be answered without any user-behaviour data at all. The project asks: can we recommend similar movies using only the movies' own attributes (genres, keywords, cast, crew and overview) and serve it as an app anyone can use?`,
        'Motivation': `Recommendation systems are one of the most visible applications of machine learning. I wanted to build one end to end, from raw TMDB metadata to a deployed app, and then explain it clearly in writing. That explanation became my first Medium article.`,
        'Dataset and data sources': `The TMDB 5000 dataset: two CSV files, tmdb_5000_movies.csv (title, genres, keywords, overview and more) and tmdb_5000_credits.csv (cast and crew), merged on movie ID. Movie posters are fetched live from the TMDB API at recommendation time.`,
        'Methodology': `- Clean the data: keep the fields that describe a movie's content (genres, keywords, top cast, director, overview) and drop fields such as budget or revenue that describe popularity rather than similarity.
- Engineer features: parse the JSON-like columns, keep the top-billed cast and the director, then combine all text fields into one 'tags' string per movie.
- Vectorise: convert each movie's tags into a numerical vector with scikit-learn's CountVectorizer.
- Score similarity: compute cosine similarity between every pair of movies and store the matrix for fast lookups.
- Recommend: for the selected movie, sort similarity scores, take the top five and fetch their posters from the TMDB API.`,
        'Technical architecture': `movie_recommender.ipynb builds the cleaned movie dictionary (movie_dict.pkl) and the similarity matrix (similarity.pkl). app.py (the Streamlit app) loads both pickles plus the TMDB API key, renders the movie selector and shows the top five recommendations with posters. requirements.txt pins the runtime dependencies for Streamlit Cloud.`,
        'Implementation': `The app loads movie_dict.pkl (movie metadata) and similarity.pkl (precomputed cosine similarity matrix) at start-up. When a user selects a movie and presses Recommend, the app finds its index, takes the five highest-scoring other movies and requests each poster from the TMDB API. Because similarity is precomputed, recommendations return instantly and the deployed app needs only Python, the pickles and an API key.`,
        'Results and evaluation': `The system returns five sensible recommendations for each queried movie and runs live at movietalk.streamlit.app. Selecting a popular sci-fi or action film returns films that share its genres, keywords, cast and director, the expected behaviour of content-based filtering. Evaluation so far is qualitative; a human-rated test set or precision@k is the natural next step.`,
        'Challenges and learnings': `- Merging two datasets with differently formatted JSON-like columns (genres, cast, crew, keywords) was most of the data work.
- What goes into the 'tags' field determines recommendation quality; including overview text made results more thematic.
- Precomputing the 5,000 × 5,000 similarity matrix keeps the app fast at the cost of a larger pickle file.
- Deploying to Streamlit Cloud with a secret API key was a practical lesson in environment variables.`,
        'Future improvements': `- Switch from count vectors to TF-IDF or sentence embeddings for better semantic similarity.
- Add hybrid signals (ratings, popularity) and evaluate with precision@k.
- Cache posters and handle missing TMDB images gracefully.
- Build a “more like this” browsing flow instead of single-movie lookup.`
      }
    },
    {
      title: 'Nepal House Price Prediction',
      subtitle: 'Cleaning messy listings + regression baselines',
      category: 'Machine learning · Regression',
      description: 'Cleaning a scraped Nepali real-estate dataset and modelling property prices with linear and random-forest baselines.',
      stack: 'Python, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn',
      art: 2,
      github: 'https://github.com/prajwal0756/Nepal_house_price-prediction',
      demo: null,
      metrics: [
        ['2,655', 'sale listings after cleaning'],
        ['NPR 1.07 Cr', 'MAE (random forest)'],
        ['0.37', 'R² on a 531-property test set']
      ],
      figures: [
        { after: 'Dataset and data sources', src: '/img/cases/house-missing.webp', alt: 'Bar chart of missing values percentage by column: built-up area about 79 percent, bathroom 10 percent, bedroom 8 percent, facing 6 percent, price 6 percent, land area 5 percent, floor 3 percent', caption: 'Missing-value profile before cleaning: built-up area is missing for most listings and was dropped.' },
        { after: 'Results and evaluation', src: '/img/cases/house-models.webp', alt: 'Bar chart comparing mean absolute error: median baseline NPR 1.68 crore, linear regression NPR 1.33 crore, random forest NPR 1.07 crore', caption: 'Model comparison on the 531-property test set: random forest cuts MAE by about a third versus the median baseline (NPR 1.68 Cr → 1.07 Cr).' },
        { after: 'Results and evaluation', src: '/img/cases/house-predicted.webp', alt: 'Scatter plot of actual versus predicted price for the random forest, clustered along the diagonal with large misses on expensive properties', caption: 'Actual vs predicted prices: most properties cluster near the diagonal; extreme commercial listings are the big misses.' }
      ],
      study: {
        'Project overview': `Nepal House Price Prediction takes a scraped dataset of Nepali real-estate listings and tries to predict asking price from property attributes. It covers the unglamorous but essential work of a real ML project: parsing prices such as “Rs. 2.9 Cr” and land sizes in aana and ropani, handling heavy missingness, exploratory analysis and honest model comparison.

A random forest reached an R² of 0.37 and MAE of NPR 1.07 crore, a useful baseline that also shows clearly why property price prediction is hard.`,
        'Problem statement': `Real-estate listing data from Nepal is messy: prices are free-text strings, land area uses local units, key fields are missing, and the distribution is heavily skewed by luxury and commercial properties. A buyer or analyst has no simple way to judge whether an asking price is reasonable for a property's location, land area, road access and rooms. The project asks how far standard regression models can go on scraped listing data, and where the data stops being enough.`,
        'Motivation': `After classification projects, I wanted a regression problem with real-world data cleaning at its centre. Nepali property listings were a good fit: a familiar domain, genuinely messy inputs and a target where cleaning decisions matter as much as the model.`,
        'Dataset and data sources': `A dataset of 3,418 property listings with title, location, price, land area, built-up area, floor, bedrooms, bathrooms, facing, road access and property type. After cleaning (dropping missing prices, filtering to sale listings and removing unusable rows), 2,655 sale properties remained for modelling (2,124 train / 531 test).`,
        'Methodology': `- Parse and normalise. Convert price strings (“Rs. 2.9 Cr”, “1.99 Cr”) to numbers, convert land area from local units (aana, ropani, bigha) to a common unit, and parse road width from text such as “14-22 Feet”.
- Clean. Remove duplicates, inspect missing-value patterns, fix impossible values and drop built-up area, which was missing for most rows.
- Explore. Histograms, box plots and correlation heatmaps for price, land area, floors, bedrooms and bathrooms; price by district and locality.
- Model. Train a median baseline, linear regression and a random forest (300 trees) inside one scikit-learn ColumnTransformer pipeline with median imputation, scaling, one-hot encoding and unknown-category handling.
- Evaluate. MAE, RMSE and R² on the held-out 20% test set, plus a manual inspection of the largest errors.`,
        'Technical architecture': `Data Cleaning.ipynb produces Analytics_datset.csv and modeling.csv; EDA.ipynb holds the exploratory plots; the modelling pipeline lives in src/untitled.py and compares three models with identical preprocessing.`,
        'Implementation': `Numeric features (land area, floor, bedroom, bathroom, road width) go through median imputation and StandardScaler. Categorical features (district, locality, facing, road access) go through constant imputation and OneHotEncoder(handle_unknown='ignore'). The random forest uses 300 trees with min_samples_leaf=2 and a fixed random state for reproducibility.`,
        'Results and evaluation': `On the 531-property test set:

- Median baseline: MAE NPR 1.68 Cr, RMSE 3.10 Cr, R² −0.08.
- Linear regression: MAE NPR 1.33 Cr, RMSE 2.71 Cr, R² 0.17.
- Random forest: MAE NPR 1.07 Cr, RMSE 2.37 Cr, R² 0.37.

The random forest beats the baseline clearly but explains only 37% of price variance. Price skewness is 3.43, and the largest errors come from commercial buildings, hotels and unusual locations: the model has too few examples of those to learn them. That is the honest limit of this dataset, not a tuning failure.`,
        'Challenges and learnings': `- Most of the effort was data cleaning: unit conversion, string parsing and deciding what to drop.
- Extreme outliers dominate squared-error metrics; a log-transformed target or robust loss is the natural next step.
- Location is the most important feature, but free-text localities are sparse, so grouping them by district helped.
- Reporting a negative baseline R² and a modest 0.37 kept the write-up honest: the model is a starting point and the pipeline is reusable on better data.`,
        'Future improvements': `- Predict log(price) and use quantile or Huber loss to reduce the pull of outliers.
- Collect more listings with consistent fields and richer location features (coordinates, amenities).
- Try gradient boosting and target encoding for locality.
- Present predictions in a small Streamlit estimator with clear confidence caveats.`
      }
    }
  ],

  // Currently exploring: what I am working on, learning and building right now.
  exploring: [
    {
      title: 'Ghumantey: NLP for Nepal travel',
      status: 'Minor project',
      text: 'A natural-language travel recommender for Nepal. Intent detection, sentence embeddings and ranked destination recommendations, served through React, FastAPI and PostgreSQL.',
      link: '/project.html?id=2',
      linkText: 'Read the case study'
    },
    {
      title: 'Deep learning',
      status: 'Learning now',
      text: 'Going deeper into neural networks: how layers learn representations, how models are trained and evaluated, and how the ideas apply to real data.'
    },
    {
      title: 'Final-year major project',
      status: 'In progress',
      text: 'The current chapter of my degree: final-year research and major project work at IOE Purwanchal Campus. The problem statement, method and results will be published here when complete.'
    },
    {
      title: 'Inflectaa content creation',
      status: 'Ongoing',
      text: 'Creating educational AI and data science content for Inflectaa: explainers, project breakdowns and visual stories shared on YouTube and Instagram.',
      link: 'https://www.youtube.com/@Inflectaa',
      linkText: 'Explore Inflectaa'
    }
  ],

  // Articles accept: category, title, description, date, readingTime, platform, url, image
  articles: [
    {
      category: 'Machine Learning · Project Walkthrough',
      title: 'Building a Movie Recommendation System Using Machine Learning and Deploying It with Streamlit',
      description: 'How content-based filtering works, and how I built and deployed a movie recommender with Streamlit, from TMDB data to a live app.',
      date: '26 Jul 2026',
      readingTime: '2 min read',
      platform: 'Medium',
      url: 'https://medium.com/@datasciencewithprajwal/building-a-movie-recommendation-system-using-machine-learning-and-deploying-it-with-streamlit-5da277df9070'
    }
  ],

  // Journey: dates drafted from the CV and GitHub history (edit freely).
  journey: [
    { date: '2024', title: 'Started B.E. Computer Engineering', text: 'Joined IOE Purwanchal Campus in Dharan and began building foundations in programming, data structures and systems.' },
    { date: '2024 to 2025', title: 'Started learning data science', text: 'Python, statistics, Pandas and SQL: learning to explore data and ask better questions of it.' },
    { date: '2026', title: 'Machine learning projects', text: 'Telco churn, house-price prediction and a movie recommender, taken from raw, messy data to working applications.' },
    { date: '2026', title: 'DocuMind', text: 'Built and deployed an AI document assistant that turns PDFs and scans into summaries, key points and review questions.' },
    { date: '2026', title: 'Ghumantey', text: 'Built Ghumantey, an AI travel recommender for Nepal that turns natural-language trip requests into ranked destinations. Shipped as my minor project.' },
    { date: '2026', title: 'Writing & Inflectaa', text: 'Published my first Medium walkthrough and started sharing AI and data-science explainers through Inflectaa.' },
    { date: '2026 to Present', title: 'Deep learning', text: 'Currently going deeper into neural networks and deep learning, studying how modern models are built and trained and applying the ideas to new experiments.' },
    { date: '2026 to Present', title: 'Final year: research & major project', text: 'Final-year research and major project underway, building on the machine learning and AI work from earlier steps.' }
  ]
});
