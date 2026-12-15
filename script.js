const projectDetails = {
  retail: {
    kicker:"CASE STUDY / COMPUTER VISION",
    title:"Retail shelf intelligence",
    summary:"A computer vision workflow designed to turn store-shelf imagery into structured retail intelligence and planogram compliance signals.",
    problem:"Retail shelf analysis involves varied image quality, complex shelf layouts, product-level visual similarity and large image volumes. The system needs to move from raw imagery to reliable shelf and product-level outputs.",
    approach:"A multi-stage pipeline spanning image quality checks, shelf and rack localization, perspective handling, product detection and classification, followed by business-rule-based scoring. Production engineering focused on throughput, optimized inference and orchestration.",
    outcome:"Contributed to enterprise-scale delivery and optimization. The broader pipeline reached approximately 20,000 images per hour in the referenced operating setup, with processing and model-serving improvements.",
    tech:["Computer Vision","YOLO","OpenCV","EfficientNet","ONNX","Ray Serve","Azure"]
  },
  sales: {
    kicker:"CASE STUDY / DECISION INTELLIGENCE",
    title:"AI-powered sales intelligence",
    summary:"A decision-support framework for identifying and prioritizing high-potential healthcare professionals using sales context and geographic intelligence.",
    problem:"Sales teams need a consistent way to prioritize a large universe of professionals, understand local opportunity and make field engagement more focused. Raw sales history alone may not describe future potential.",
    approach:"Combine profile and sales signals with geographic context, nearby provider information, market indicators and explainable scoring. The framework is designed to expose the rationale behind a priority recommendation rather than only returning a score.",
    outcome:"An evolving framework and innovation initiative demonstrating business-oriented AI problem framing, explainability and the integration of structured and contextual signals. This is presented as framework work, not a claimed enterprise production deployment.",
    tech:["Segmentation","Ranking","Geospatial Analysis","Explainable Scoring","Decision Systems"]
  },
  genai: {
    kicker:"CASE STUDY / GENERATIVE AI",
    title:"Intelligent document workflows",
    summary:"An enterprise automation concept exploring how language models and document intelligence can reduce manual work across information-heavy processes.",
    problem:"Business workflows often rely on emails, attachments and manual extraction into trackers or downstream systems. The challenge is to extract useful information while retaining review, traceability and appropriate data handling.",
    approach:"Explore a workflow connecting email intake, document extraction, retrieval and structured outputs, with human review and enterprise integration points. The design considers privacy, validation and operational controls.",
    outcome:"A proof-of-concept experience demonstrating applied GenAI, workflow orchestration and enterprise integration thinking. It is distinguished from production deployments.",
    tech:["Generative AI","Document Intelligence","Azure","Workflow Automation","Human Review"]
  },
  optimization: {
    kicker:"CASE STUDY / GENAI OPTIMIZATION",
    title:"GenAI cost optimization",
    summary:"Improving the efficiency of LLM-powered workflows by reducing unnecessary token consumption and optimizing how requests are handled.",
    problem:"LLM applications can accumulate significant inference costs through oversized context, repeated information, inefficient prompts and unnecessary model calls. Cost improvements must be balanced with output quality.",
    approach:"Apply workflow and prompt optimization, review context usage and improve request efficiency. Evaluate changes against task quality and operational needs rather than treating token reduction as the only success measure.",
    outcome:"Reported approximately 90% token-cost reduction in a referenced solution context. Exact baseline, workload and evaluation scope should be shared in a conversation where appropriate.",
    tech:["LLMs","Prompt Engineering","Context Optimization","Evaluation","Production AI"]
  },
  engineering: {
    kicker:"CASE STUDY / AI ENGINEERING",
    title:"Scalable AI engineering",
    summary:"Production-oriented model serving and pipeline engineering for computer vision and machine learning workloads.",
    problem:"A model that performs well in an experiment still needs reliable serving, throughput, latency management, reproducibility and integration with enterprise data workflows.",
    approach:"Work across model optimization, packaging and inference serving, orchestration and pipeline execution. Technologies in the delivery environment included Ray Serve, ONNX, MLflow and Azure services.",
    outcome:"Contributed to production pipeline optimization, including an Azure Data Factory workflow improvement from roughly four hours to around one hour in a referenced setup.",
    tech:["Ray Serve","ONNX","MLflow","Azure","Model Serving","MLOps"]
  }
};
const modal = document.getElementById("project-modal");
const setText = (id, value) => document.getElementById(id).textContent = value;
function openProject(key){
  const p = projectDetails[key]; if(!p) return;
  setText("modal-kicker",p.kicker); setText("modal-title",p.title); setText("modal-summary",p.summary);
  setText("modal-problem",p.problem); setText("modal-approach",p.approach); setText("modal-outcome",p.outcome);
  const tech = document.getElementById("modal-tech"); tech.replaceChildren();
  p.tech.forEach(t=>{const el=document.createElement("span");el.textContent=t;tech.appendChild(el)});
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
  document.querySelector(".modal-close").focus();
}
function closeProject(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openProject(b.dataset.open)));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",closeProject));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))closeProject()});
const menuButton=document.querySelector(".menu-toggle"), nav=document.querySelector(".nav-links");
menuButton.addEventListener("click",()=>{const isOpen=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(isOpen))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false")}));
document.getElementById("year").textContent=new Date().getFullYear();
