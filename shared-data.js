// ==================================================================
// SHARED DATA MODULE
// Loaded by both sec-hiring-report.html (dashboard) and
// data-manager.html (data entry page). Because both pages are
// served from the same site/origin, they share the same
// localStorage — so saving data in data-manager.html immediately
// syncs to sec-hiring-report.html (on reload, or live if both are
// open in separate tabs at once).
// ==================================================================

const STORAGE_KEY = 'secHiringDashboardDraft'; // local, unpublished draft only — not the live source
const DATA_FILE = 'data.json'; // published data file, same folder, committed to GitHub

const DEFAULT_DATA = {
    meta: {
        reportDate: 'Aug 17, 2026',
        reviewPeriod: 'W33 (9/8 – 15/8)'
    },
    regions: {
        all: { label: 'Nationwide', applicants: 145, applicantsSub: 'South: 97 | North/Central: 48', pass: 10, passSub: 'South: 7 • Central: 2 • North: 1', active: 38, activeSub: 'South: 25 | North: 10 | Central: 3', net: '+34', netSub: '37 Onboarded / 3 Resigned', newReqTitle: '11 NEW', newReqDesc: 'South: 6 | North: 4 | Central: 1', actReqTitle: '38 REQUESTS', actReqDesc: 'South: 25 | North: 10 | Central: 3' },
        South: { label: 'South Region', applicants: 97, applicantsSub: '66.8% of Nationwide Applicants', pass: 7, passSub: 'NSO: 2 | NSO Exist: 1 | Exist: 4', active: 25, activeSub: 'NSO: 7 | NSO Exist: 1 | Exist: 17', net: '+24', netSub: '26 Onboarded / 2 Resigned', newReqTitle: '6 NEW', newReqDesc: 'NSO: 2 | NSO Exist: 1 | Exist: 3', actReqTitle: '25 REQUESTS', actReqDesc: 'NSO: 7 | NSO Exist: 1 | Exist: 17' },
        Central: { label: 'Central Region', applicants: 24, applicantsSub: 'Central Applicants Breakdown', pass: 2, passSub: 'Exist: 2', active: 3, activeSub: 'NSO: 1 | NSO Exist: 1 | Exist: 1', net: '+5', netSub: '6 Onboarded / 1 Resigned', newReqTitle: '1 NEW', newReqDesc: 'NSO: 0 | NSO Exist: 0 | Exist: 1', actReqTitle: '3 REQUESTS', actReqDesc: 'NSO: 1 | NSO Exist: 1 | Exist: 1' },
        North: { label: 'North Region', applicants: 24, applicantsSub: 'North Applicants Breakdown', pass: 1, passSub: 'Exist: 1', active: 10, activeSub: 'NSO: 4 | NSO Exist: 0 | Exist: 6', net: '+5', netSub: '5 Onboarded / 0 Resigned', newReqTitle: '4 NEW', newReqDesc: 'NSO: 2 | NSO Exist: 0 | Exist: 2', actReqTitle: '10 REQUESTS', actReqDesc: 'NSO: 4 | NSO Exist: 0 | Exist: 6' }
    },
    pipeline: [
        { region: 'South', nso: 2, nsoExist: 1, exist: 4, total: 7 },
        { region: 'North', nso: 0, nsoExist: 0, exist: 1, total: 1 },
        { region: 'Central', nso: 0, nsoExist: 0, exist: 2, total: 2 }
    ],
    weeklyTrends: {
        weeks: ['W30', 'W31', 'W32', 'W33'],
        South: [13, 10, 7, 7],
        Central: [5, 4, 3, 2],
        North: [2, 2, 2, 1]
    },
    dmResignations: [
        { region: 'South', name: 'Nguyễn Thị Kim Thương', emp: 14, resign: 8, rate: '57%' },
        { region: 'South', name: 'Nguyễn Thị Thanh Thảo', emp: 17, resign: 8, rate: '47%' },
        { region: 'South', name: 'Đặng Thị Thanh Hồng', emp: 15, resign: 6, rate: '40%' },
        { region: 'South', name: 'Trần Ngọc Nhanh', emp: 14, resign: 5, rate: '36%' },
        { region: 'South', name: 'Nguyễn Thị Kim Ngân', emp: 35, resign: 12, rate: '34%' },
        { region: 'South', name: 'Phùng Thanh Long', emp: 12, resign: 4, rate: '33%' },
        { region: 'South', name: 'Lê Đình Thảo', emp: 23, resign: 7, rate: '30.43%' },
        { region: 'Central', name: 'Phạm Tuân', emp: 18, resign: 10, rate: '56%' },
        { region: 'Central', name: 'Nguyễn Hà Quân', emp: 13, resign: 5, rate: '38%' },
        { region: 'Central', name: 'Phạm Thị Huệ', emp: 11, resign: 4, rate: '36%' },
        { region: 'Central', name: 'Phạm Kiều Chinh', emp: 3, resign: 1, rate: '33%' },
        { region: 'North', name: 'Nguyễn Thị Hoa', emp: 9, resign: 3, rate: '33%' },
        { region: 'North', name: 'Trịnh Thị My', emp: 9, resign: 3, rate: '33%' },
        { region: 'North', name: 'Nguyễn Thị Thúy Nga', emp: 23, resign: 7, rate: '30%' }
    ],
    logs: [
        { name: 'Y Layar Niê', region: 'South', store: 'GRBDLK002 131 Le Thanh Tong BMT', dm: 'Nguyễn Thị Kim Thương', start: '04-Sep-23', resign: '01-Jan-26', days: 850, reason: 'Family' },
        { name: 'Nguyễn Phúc Anh Minh', region: 'South', store: 'GRBDLK002 131 Le Thanh Tong BMT', dm: 'Nguyễn Thị Kim Thương', start: '23-Apr-24', resign: '02-May-26', days: 739, reason: 'New job' },
        { name: 'Trần Phạm Nam Phong', region: 'South', store: 'GRBDLK002 131 Le Thanh Tong BMT', dm: 'Nguyễn Thị Kim Thương', start: '04-Aug-25', resign: '01-Jan-26', days: 150, reason: 'Resign without notice' },
        { name: 'Lê Ngọc Quang', region: 'Central', store: 'HCSDNA0038 29 Thang 3 Da Nang', dm: 'Phạm Tuân', start: '24-Jul-23', resign: '01-May-26', days: 1012, reason: 'Health' },
        { name: 'Huỳnh Thanh Thông', region: 'Central', store: 'HCSDNA0038 29 Thang 3 Da Nang', dm: 'Phạm Tuân', start: '22-Jul-24', resign: '01-Jan-26', days: 528, reason: 'Health' },
        { name: 'Giáp Hoàng Hà', region: 'Central', store: 'HCSDNA0038 29 Thang 3 Da Nang', dm: 'Phạm Tuân', start: '10-Mar-25', resign: '01-Apr-26', days: 387, reason: 'Personal' },
        { name: 'Thái Văn Phong', region: 'Central', store: 'GRBDNA008 233 Ng Van Thoai DNG', dm: 'Phạm Thị Huệ', start: '10-Jun-24', resign: '01-Mar-26', days: 629, reason: 'Health' },
        { name: 'Nguyễn Thượng Hòa', region: 'Central', store: 'HCSDNA0025 338 Ng Van Linh DNG', dm: 'Phạm Thị Huệ', start: '08-Sep-19', resign: '01-Jun-26', days: 2458, reason: 'Personal' },
        { name: 'Nguyễn Thanh Tú', region: 'South', store: 'HCSBLI0001 Hoa Binh Bac Lieu', dm: 'Phạm Thị Ngọc Thanh', start: '17-Jun-22', resign: '14-Aug-26', days: 1519, reason: 'Personal' },
        { name: 'Nguyễn Minh Tuấn', region: 'Central', store: 'HCSDNA0017 214 Tran Phu DNG', dm: 'Huỳnh Thị Kim Dung', start: '17-Feb-25', resign: '01-Aug-26', days: 530, reason: 'Personal' }
    ],
    turnoverByRM: [
        { name: 'Hoang Minh Duc', avgHC: 165, resigned: 44, rate: '26.7%' },
        { name: 'Pham Van Nam', avgHC: 672, resigned: 176, rate: '26.2%' },
        { name: 'Nguyen Van Thanh', avgHC: 131, resigned: 32, rate: '24.4%' },
        { name: 'Nguyen Chi Dong', avgHC: 95, resigned: 18, rate: '18.9%' }
    ],
    turnoverByOM: [
        { name: 'Ngo Thi Phuong Vi', avgHC: 163, rate8M: '31.3%', rateFC: '46.9%' },
        { name: 'Lu Ha Long', avgHC: 94, rate8M: '27.7%', rateFC: '41.5%' },
        { name: 'Bui Kim Tuc', avgHC: 85, rate8M: '27.1%', rateFC: '40.6%' },
        { name: 'Nguyen Hieu Minh', avgHC: 148, rate8M: '26.4%', rateFC: '39.5%' },
        { name: 'Nguyen Thi Trang Tri', avgHC: 91, rate8M: '21.9%', rateFC: '32.9%' },
        { name: 'Le Thi Thuy Lien', avgHC: 91, rate8M: '18.7%', rateFC: '28.0%' }
    ],
    turnoverMonthly: {
        months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        byRM: [
            { name: 'HC03000006 - Nguyễn Văn Thành', data: [3.9, 5.6, 2.4, 2.4, 0.8, 5.1, 4.3, 0.0] },
            { name: 'HC08000007 - Hoàng Minh Đức', data: [3.4, 3.5, 5.4, 2.5, 4.8, 3.2, 3.1, 0.6] },
            { name: 'HC09000010 - Nguyễn Chí Đông', data: [3.3, 1.1, 1.1, 3.2, 5.1, 3.0, 2.0, 0.0] },
            { name: 'HC12000004 - Phạm Văn Năm', data: [3.3, 2.3, 5.2, 4.3, 4.1, 3.7, 3.3, 0.3] }
        ],
        byOM: [
            { name: 'Bui Kim Tuc', data: [2.3, 2.3, 7.1, 6.1, 2.4, 2.3, 4.5, 0.0] },
            { name: 'Le Thi Thuy Lien', data: [3.3, 1.1, 5.5, 3.2, 1.1, 3.2, 1.1, 0.0] },
            { name: 'Lu Ha Long', data: [2.2, 2.2, 5.3, 3.3, 7.4, 3.0, 2.0, 1.9] },
            { name: 'Ngo Thi Phuong Vi', data: [7.3, 2.0, 3.8, 3.1, 2.4, 6.8, 5.3, 0.0] },
            { name: 'Nguyen Hieu Minh', data: [1.4, 3.4, 3.4, 6.1, 5.7, 2.7, 3.9, 0.0] },
            { name: 'Nguyen Thi Trang Tri', data: [1.1, 2.0, 7.6, 3.2, 5.7, 1.1, 1.1, 0.0] }
        ]
    }
};

// Deep clone helper (avoids mutating DEFAULT_DATA)
function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
}

// Loads the PUBLISHED dataset: fetches data.json from the same folder
// (this is the file you commit/upload to GitHub). If it can't be
// fetched (not published yet, or opened via file:// where fetch of
// local files is blocked), falls back to a local unpublished draft,
// then finally to DEFAULT_DATA.
// Returns { data, source } where source is 'file' | 'draft' | 'default'.
async function loadPublishedData() {
    try {
        const res = await fetch(`${DATA_FILE}?_=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
            const data = await res.json();
            return { data, source: 'file' };
        }
    } catch (e) {
        console.warn('Could not fetch data.json (expected if not published yet, or opened via file://).', e);
    }
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return { data: JSON.parse(saved), source: 'draft' };
    } catch (e) {
        console.warn('Could not read local draft.', e);
    }
    return { data: cloneData(DEFAULT_DATA), source: 'default' };
}

// Saves a LOCAL, unpublished draft (this browser only). Does not affect
// the live dashboard — only committing data.json to GitHub does that.
function saveDraft(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;
    } catch (e) {
        console.warn('Could not save draft to this browser.', e);
        return false;
    }
}

function clearDraft() {
    localStorage.removeItem(STORAGE_KEY);
}

// Triggers a browser download of data.json — this is the file you
// commit/upload to your GitHub repo to publish updates.
function downloadDataJSON(data, filename = 'data.json') {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}
