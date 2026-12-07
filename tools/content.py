"""Editorial data used to build the four static pages."""

SERVICES = [
    ("ai", "Artificial Intelligence Solutions", "AI solutions", "layers", "Decide where intelligence belongs in a workflow and design a system around that decision.", "Give teams a consistent way to handle complex information.", "Document triage · Decision support"),
    ("generative", "Generative AI Solutions", "Generative AI", "sparkles", "Turn an approved knowledge base into a drafting partner that can cite its sources and hand decisions back to people.", "Help specialists spend more time reviewing ideas and less time starting from a blank page.", "Knowledge assistants · Content drafting"),
    ("learning", "Machine Learning and Deep Learning", "Machine learning", "network", "Train and evaluate models against representative examples, including the unusual cases that matter to operators.", "Surface patterns that are difficult to express as fixed rules.", "Quality classification · Anomaly detection"),
    ("agents", "AI Agents and Intelligent Assistants", "AI agents", "orbit", "Design assistants with bounded tasks, approved tools and clear handoffs when a request needs human judgment.", "Reduce the effort of moving between systems to complete routine work.", "Service desk triage · Research assistance"),
    ("automation", "Intelligent Process Automation", "Intelligent automation", "workflow", "Map a repeatable process, connect its steps and route exceptions to the people equipped to resolve them.", "Make recurring work easier to trace, review and improve.", "Invoice routing · Onboarding workflows"),
    ("language", "Natural Language Processing", "Language processing", "whole-word", "Structure unstructured language with extraction, classification and search tailored to a team’s terminology.", "Find useful context across large collections of text.", "Contract indexing · Feedback analysis"),
    ("vision", "Computer Vision", "Computer vision", "scan-eye", "Build image pipelines around lighting conditions, representative samples and the cost of an incorrect detection.", "Help reviewers focus their attention on frames that need a closer look.", "Visual inspection · Inventory recognition"),
    ("predictive", "Predictive Analytics and Data Intelligence", "Data intelligence", "chart-spline", "Connect historical patterns to planning decisions with forecasts, uncertainty ranges and ongoing evaluation.", "Give planners a clearer view of demand and potential exceptions.", "Demand planning · Capacity forecasting"),
    ("custom", "Custom AI Application Development", "Custom applications", "blocks", "Design an application around its users, connecting models, interfaces and feedback into a practical tool.", "Bring intelligence into the environment where work already happens.", "Internal copilots · Specialist workbenches"),
    ("consulting", "AI Consulting and Digital Transformation", "AI consulting", "compass", "Assess a proposed use case against data readiness, operational constraints and the value of a small pilot.", "Prioritize feasible investments and define what a useful outcome looks like.", "Opportunity mapping · Pilot roadmaps"),
    ("integration", "Enterprise AI Integration", "Enterprise integration", "cable", "Connect an AI capability to existing systems through controlled interfaces, access rules and observable events.", "Keep information moving across teams with a clear record of system behavior.", "CRM enrichment · Knowledge retrieval"),
    ("governance", "Responsible AI and Governance", "Responsible AI", "scale", "Develop review practices for data use, model behavior and human oversight throughout the life of an application.", "Make decisions about risk, accountability and deployment easier to explain.", "Model review · Oversight workflows"),
]

INDUSTRIES = [
    ("Healthcare", "Help administrative teams find relevant records and route documentation for human review.", "language"),
    ("Financial services", "Bring unusual transaction patterns to an analyst’s attention with context for investigation.", "predictive"),
    ("Retail", "Connect product demand, stock levels and seasonal patterns to replenishment decisions.", "learning"),
    ("Manufacturing", "Flag visual defects for inspection and trace recurring issues to a production step.", "vision"),
    ("Education", "Organize learning materials around a learner’s question and give educators control over suggestions.", "generative"),
    ("Logistics", "Highlight potential delivery exceptions so dispatch teams can review options sooner.", "integration"),
    ("Enterprise operations", "Route internal requests by intent, owner and urgency across business systems.", "automation"),
]
JOURNEY = [
    ("Discover", "Start with the decision.", "Listen to the people doing the work. Map the inputs, the exceptions and the point where better information matters.", "consulting"),
    ("Strategize", "Choose a useful first step.", "Identify a bounded opportunity, agree on success criteria and decide how to compare a pilot with today’s process.", "ai"),
    ("Develop", "Make the idea tangible.", "Build a working prototype against representative data, with review points for the people who will use it.", "custom"),
    ("Integrate", "Connect it to real work.", "Fit the application into existing tools, permissions and operational routines. Make handoffs explicit.", "integration"),
    ("Evolve", "Learn from use.", "Review errors, changing data and user feedback. Use those observations to guide the next improvement.", "learning"),
]
VALUES = [
    ("Innovation", "sparkles", "Test an unfamiliar idea through a small, observable experiment."),
    ("Integrity", "diamond", "Explain the source, limits and uncertainty behind a recommendation."),
    ("Intelligent thinking", "network", "Understand the decision before choosing the model."),
    ("Responsibility", "scale", "Give people the ability to question, correct and stop a system."),
    ("Collaboration", "git-merge", "Design with the people closest to the work."),
    ("Continuous evolution", "refresh-cw", "Use feedback from real use to guide each revision."),
]

