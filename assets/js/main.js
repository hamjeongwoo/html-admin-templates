const fallbackTemplates = [
  {
    id: "saas-dashboard",
    name: "SaaS Dashboard",
    description: "구독 매출, 고객 상태, 제품 사용량을 한눈에 관리하는 SaaS 관리자 템플릿",
    status: "building",
    tags: ["saas", "dashboard", "subscription", "analytics"],
    thumbnail: "assets/images/thumbnails/saas-dashboard.png",
    url: "templates/saas-dashboard/index.html",
    loginUrl: "templates/saas-dashboard/login.html"
  },
  {
    id: "ecommerce-dashboard",
    name: "Ecommerce Dashboard",
    description: "상품 이미지, 주문, 매출, 재고 상태를 사진 중심 UI로 관리하는 이커머스 관리자 템플릿",
    status: "building",
    tags: ["ecommerce", "dashboard", "orders", "inventory", "photo-led"],
    thumbnail: "assets/images/thumbnails/ecommerce-dashboard.png",
    url: "templates/ecommerce-dashboard/index.html",
    loginUrl: "templates/ecommerce-dashboard/login.html"
  },
  {
    id: "ai-claude-dashboard",
    name: "AI Claude Dashboard",
    description: "warm cream, coral, dark product surface 기반의 AI 에이전트 운영 관리자 템플릿",
    status: "building",
    tags: ["ai", "claude", "agents", "model-monitoring", "editorial"],
    thumbnail: "assets/images/thumbnails/ai-claude-dashboard.png",
    url: "templates/ai-claude-dashboard/index.html",
    loginUrl: "templates/ai-claude-dashboard/login.html"
  },
  {
    id: "ai-cohere-command",
    name: "AI Cohere Command",
    description: "enterprise AI deployment, inference, governance를 관리하는 sober command center 템플릿",
    status: "building",
    tags: ["ai", "cohere", "enterprise", "inference", "governance"],
    thumbnail: "assets/images/thumbnails/ai-cohere-command.png",
    url: "templates/ai-cohere-command/index.html",
    loginUrl: "templates/ai-cohere-command/login.html"
  },
  {
    id: "dev-cursor-agent",
    name: "Dev Cursor Agent",
    description: "warm cream IDE mockup과 AI timeline을 중심으로 한 코딩 에이전트 운영 템플릿",
    status: "building",
    tags: ["developer", "cursor", "ai-agent", "ide", "code-review"],
    thumbnail: "assets/images/thumbnails/dev-cursor-agent.png",
    url: "templates/dev-cursor-agent/index.html",
    loginUrl: "templates/dev-cursor-agent/login.html"
  },
  {
    id: "dev-expo-platform",
    name: "Dev Expo Platform",
    description: "React Native 빌드, 릴리스, 배포 플로우를 관리하는 Expo 스타일 플랫폼 템플릿",
    status: "building",
    tags: ["developer", "expo", "react-native", "builds", "deploy"],
    thumbnail: "assets/images/thumbnails/dev-expo-platform.png",
    url: "templates/dev-expo-platform/index.html",
    loginUrl: "templates/dev-expo-platform/login.html"
  },
  {
    id: "no-code-lovable-studio",
    name: "No-code Lovable Studio",
    description: "프롬프트 작성기, 프로젝트 갤러리, stats strip을 갖춘 warm no-code studio 템플릿",
    status: "building",
    tags: ["no-code", "lovable", "studio", "prompt", "gallery"],
    thumbnail: "assets/images/thumbnails/no-code-lovable-studio.png",
    url: "templates/no-code-lovable-studio/index.html",
    loginUrl: "templates/no-code-lovable-studio/login.html"
  },
  {
    id: "security-sentri-portal",
    name: "Security Sentri Portal",
    description: "점검업무분류 관리 화면을 Sentri 계열 midnight/lime 콘솔 감성으로 재해석한 보안 포털 템플릿",
    status: "building",
    tags: ["security", "sentri", "portal", "classification", "datagrid"],
    thumbnail: "assets/images/thumbnails/security-sentri-portal.png",
    url: "templates/security-sentri-portal/index.html",
    loginUrl: "templates/security-sentri-portal/login.html"
  }
];

const state = {
  templates: [],
  query: "",
  tag: "all"
};

const grid = document.querySelector("#templateGrid");
const search = document.querySelector("#templateSearch");
const tagFilters = document.querySelector("#tagFilters");

async function loadTemplates() {
  try {
    const response = await fetch("data/templates.json");
    if (!response.ok) throw new Error("Template data unavailable");
    state.templates = await response.json();
  } catch (error) {
    state.templates = fallbackTemplates;
  }
  renderFilters();
  renderTemplates();
}

function renderFilters() {
  const tags = ["all", ...new Set(state.templates.flatMap((template) => template.tags))];
  tagFilters.innerHTML = tags.map((tag) => (
    `<button class="filter-button${tag === state.tag ? " active" : ""}" type="button" data-tag="${tag}">${tag}</button>`
  )).join("");
}

function renderTemplates() {
  const query = state.query.trim().toLowerCase();
  const filtered = state.templates.filter((template) => {
    const searchable = [template.name, template.description, ...template.tags].join(" ").toLowerCase();
    const matchesQuery = !query || searchable.includes(query);
    const matchesTag = state.tag === "all" || template.tags.includes(state.tag);
    return matchesQuery && matchesTag;
  });

  grid.innerHTML = filtered.map((template) => `
    <article class="template-card">
      <a class="template-preview" href="${template.url}" aria-label="${template.name} 데모 열기">
        <img src="${template.thumbnail}" alt="${template.name} preview">
      </a>
      <div class="template-body">
        <div class="template-meta">
          <h3 class="template-title">${template.name}</h3>
          <span class="status">${template.status}</span>
        </div>
        <p class="template-description">${template.description}</p>
        <div class="tag-list">
          ${template.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
        <div class="card-actions">
          <a class="action-link primary" href="${template.url}">Dashboard</a>
          <a class="action-link" href="${template.loginUrl}">Login</a>
        </div>
      </div>
    </article>
  `).join("");
}

search.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderTemplates();
});

tagFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tag]");
  if (!button) return;
  state.tag = button.dataset.tag;
  renderFilters();
  renderTemplates();
});

loadTemplates();
