const initialRows = [
  { no: 1, major: "정보보안", middle: "일반", name: "정보보안-일반-추가", active: "N", note: "1111", customer: "공통", createdBy: "1", createdAt: "2026-05-20 18:19:46", updatedBy: "1", updatedAt: "2026-05-20 19:09:19" },
  { no: 2, major: "정보보안", middle: "일반", name: "정보보안-일반", active: "N", note: "333", customer: "공통", createdBy: "1", createdAt: "2026-02-07 00:26:42", updatedBy: "1", updatedAt: "2026-04-28 17:57:15" },
  { no: 3, major: "안전환경", middle: "일반", name: "안전환경-일반", active: "Y", note: "", customer: "공통", createdBy: "1", createdAt: "2026-02-03 18:24:36", updatedBy: "1", updatedAt: "2026-02-03 18:24:36" },
  { no: 4, major: "정보보안", middle: "공공", name: "정보보안-공공", active: "Y", note: "22", customer: "공통", createdBy: "1", createdAt: "2026-02-03 18:24:22", updatedBy: "1", updatedAt: "2026-05-20 17:06:29" },
  { no: 5, major: "정보보안", middle: "일반", name: "정보보안-일반", active: "Y", note: "11", customer: "공통", createdBy: "1", createdAt: "2026-02-03 18:23:28", updatedBy: "1", updatedAt: "2026-02-03 18:24:22" },
  { no: 6, major: "정보보안", middle: "금융", name: "정보보안-금융", active: "Y", note: "구문혁 테스트(019c121f67997acfc95c64d0fdccefb)", customer: "공통", createdBy: "1", createdAt: "2026-01-31 12:36:13", updatedBy: "admin", updatedAt: "2026-04-21 17:10:36" }
];

let rows = [...initialRows];
let filters = {};

const tableBody = document.querySelector("#tableBody");
const rowCount = document.querySelector("#rowCount");
const checkAll = document.querySelector("#checkAll");
const toast = document.querySelector("#toast");

function getFilteredRows() {
  return rows.filter((row) => {
    return (!filters.major || row.major === filters.major)
      && (!filters.middle || row.middle === filters.middle)
      && (!filters.customer || row.customer === filters.customer)
      && (!filters.active || row.active === filters.active);
  });
}

function renderRows() {
  const visibleRows = getFilteredRows();
  tableBody.innerHTML = visibleRows.map((row) => `
    <tr>
      <td><input class="row-check" type="checkbox" data-no="${row.no}" aria-label="${row.no}번 선택"></td>
      <td>${row.no}</td>
      <td>${row.major}</td>
      <td>${row.middle}</td>
      <td>${row.name}</td>
      <td>${row.active}</td>
      <td class="note">${row.note}</td>
      <td>${row.customer}</td>
      <td>${row.createdBy}</td>
      <td>${row.createdAt}</td>
      <td>${row.updatedBy}</td>
      <td>${row.updatedAt}</td>
    </tr>
  `).join("");
  rowCount.textContent = `전체 ${visibleRows.length}건 | 0-${visibleRows.length}`;
  checkAll.checked = false;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

document.querySelector("#filterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  filters = {
    major: data.get("major"),
    middle: data.get("middle"),
    customer: data.get("customer"),
    active: data.get("active")
  };
  renderRows();
  showToast("검색 조건이 적용되었습니다.");
});

document.querySelector("#resetFilters").addEventListener("click", () => {
  document.querySelector("#filterForm").reset();
  filters = {};
  renderRows();
  showToast("검색 조건을 초기화했습니다.");
});

document.querySelector("#addRow").addEventListener("click", () => {
  const nextNo = rows.length ? Math.max(...rows.map((row) => row.no)) + 1 : 1;
  rows = [{
    no: nextNo,
    major: "정보보안",
    middle: "일반",
    name: "신규-점검업무분류",
    active: "Y",
    note: "Sentri 신규 분류",
    customer: "공통",
    createdBy: "admin",
    createdAt: "2026-05-21 11:00:00",
    updatedBy: "admin",
    updatedAt: "2026-05-21 11:00:00"
  }, ...rows];
  renderRows();
  showToast("신규 행을 추가했습니다.");
});

document.querySelector("#deleteRows").addEventListener("click", () => {
  const checked = [...document.querySelectorAll(".row-check:checked")].map((input) => Number(input.dataset.no));
  if (!checked.length) {
    showToast("삭제할 행을 선택하세요.");
    return;
  }
  rows = rows.filter((row) => !checked.includes(row.no));
  renderRows();
  showToast(`${checked.length}건을 삭제했습니다.`);
});

document.querySelector("#saveRows").addEventListener("click", () => {
  showToast("변경 사항을 저장했습니다.");
});

checkAll.addEventListener("change", () => {
  document.querySelectorAll(".row-check").forEach((input) => {
    input.checked = checkAll.checked;
  });
});

document.querySelector(".hamburger").addEventListener("click", () => {
  document.body.classList.toggle("menu-collapsed");
});

renderRows();
