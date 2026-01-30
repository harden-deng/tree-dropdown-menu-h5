
// 全局元素获取 - 保留原功能
const mask = document.getElementById('mask');
const drawer = document.getElementById('drawer');
const drawerClose = document.getElementById('drawerClose');
const drawerCancel = document.getElementById('drawerCancel');
const viewBtns = document.querySelectorAll('.view-btn');
const tabItems = document.querySelectorAll('.tab-item');
const tabContents = document.querySelectorAll('.tab-content');
const companyFilter = document.getElementById('companyFilter');
const projectFilter = document.getElementById('projectFilter');
const exportSummary = document.getElementById('exportSummary');
const exportDetail = document.getElementById('exportDetail');
const searchInput = document.getElementById('searchInput');


// 初始化：为所有初始状态为隐藏的元素添加 hidden 类
// 注意：现在使用 hidden 类控制显隐
document.querySelectorAll('.project-list').forEach(el => {
    el.classList.add('hidden');
});
document.querySelectorAll('.section-list').forEach(el => {
    el.classList.add('hidden');
});

document.querySelectorAll('.company-header').forEach(header => {
    header.addEventListener('click', function () {
        const companyCard = this.closest('.company-card');
        if (!companyCard) return;

        // 不使用 getElementById，而是查找紧挨着的同级 project-list
        // 方法1：使用 nextElementSibling 查找紧挨着的下一个元素
        let projectList = this.nextElementSibling;

        // 如果下一个元素不是 project-list，则在 company-card 内查找第一个 project-list
        if (!projectList || !projectList.classList.contains('project-list')) {
            projectList = companyCard.querySelector('.project-list');
        }

        if (!projectList) return;

        const foldIcon = this.querySelector('.fold-icon');
        if (!foldIcon) return;

        // 检查是否已折叠
        const isCollapsed = projectList.classList.contains('hidden');
        
        if (isCollapsed) {
            projectList.classList.remove('hidden');
            foldIcon.textContent = '-';
        } else {
            // 折叠：添加 hidden 类
            projectList.classList.add('hidden');
            foldIcon.textContent = '+';
        }
        
        // 如果折叠，同时折叠所有子项目
        if (!isCollapsed) {
            companyCard.querySelectorAll('.project-card .fold-icon').forEach(icon => {
                icon.textContent = '+';
                const sectionList = icon.closest('.project-header').nextElementSibling;
                if (sectionList && sectionList.classList.contains('section-list')) {
                    sectionList.classList.add('hidden');
                }
            });
        }
    });
});

document.querySelectorAll('.project-header').forEach(header => {
    header.addEventListener('click', function (e) {
        // 阻止事件冒泡，避免触发其他点击事件
        e.stopPropagation();

        const projectCard = this.closest('.project-card');
        if (!projectCard) return;

        // 不使用 getElementById，而是查找紧挨着的同级 section-list
        // 方法：使用 nextElementSibling 查找紧挨着的下一个元素
        let sectionList = this.nextElementSibling;

        // 如果下一个元素不是 section-list，则在 project-card 内查找第一个 section-list
        if (!sectionList || !sectionList.classList.contains('section-list')) {
            sectionList = projectCard.querySelector('.section-list');
        }

        if (!sectionList) return;

        const foldIcon = this.querySelector('.fold-icon');
        if (!foldIcon) return;

        // 检查是否已折叠
        const isCollapsed = sectionList.classList.contains('hidden');
        
        if (isCollapsed) {
            // 展开：先移除 hidden 类
            sectionList.classList.remove('hidden');
            foldIcon.textContent = '-';
        } else {
            // 折叠：添加 hidden 类
            sectionList.classList.add('hidden');
            foldIcon.textContent = '+';
        }
    });
});

// 2. 抽屉弹窗 - 保留原数据和功能
const sectionData = {
    '电力管线搬迁1标': {
        company: '上海公路投资建设发展有限公司',
        dept: '第一事业部',
        project: 'S32公路（G1503公路-G15）',
        allSource: '39,894,416.00',
        fundPay: '39,894,416.00',
        fundPayCity: '39,894,416.00',
        cityFinance: '-',
        specialBond: '39,894,416.00',
        longBond: '-',
        certain: '39,894,416.00',
        estimate: '0.00',
        projectCost: '0.00',
        workerWage: '0.00'
    },
    '信息管线搬迁': {
        company: '上海公路投资建设发展有限公司',
        dept: '第一事业部',
        project: 'S32公路（G1503公路-G15）',
        allSource: '7,722,321.00',
        fundPay: '7,722,321.00',
        fundPayCity: '7,722,321.00',
        cityFinance: '-',
        specialBond: '7,722,321.00',
        longBond: '-',
        certain: '7,722,321.00',
        estimate: '0.00',
        projectCost: '0.00',
        workerWage: '0.00'
    },
    '施工3标': {
        company: '上海公路投资建设发展有限公司',
        dept: '第一事业部',
        project: 'S32公路（G1503公路-G15）',
        allSource: '13,500,532.00',
        fundPay: '13,500,532.00',
        fundPayCity: '13,500,532.00',
        cityFinance: '10,000,532.00',
        specialBond: '3,500,000.00',
        longBond: '0.00',
        certain: '13,500,532.00',
        estimate: '0.00',
        projectCost: '12,816,532.00',
        workerWage: '684,000.00'
    },
    '浦星公路南段主体施工2': {
        company: '上海公路投资建设发展有限公司',
        dept: '第一事业部',
        project: '浦星公路（南行港路-人民）',
        allSource: '12,150,809.00',
        fundPay: '12,150,809.00',
        fundPayCity: '12,150,809.00',
        cityFinance: '12,150,809.00',
        specialBond: '-',
        longBond: '-',
        certain: '12,150,809.00',
        estimate: '0.00',
        projectCost: '10,624,354.00',
        workerWage: '1,526,455.00'
    },
    '浦星公路南段主体施工1': {
        company: '上海公路投资建设发展有限公司',
        dept: '第一事业部',
        project: '浦星公路（南行港路-人民）',
        allSource: '15,202,474.00',
        fundPay: '15,202,474.00',
        fundPayCity: '15,202,474.00',
        cityFinance: '15,202,474.00',
        specialBond: '-',
        longBond: '-',
        certain: '15,202,474.00',
        estimate: '0.00',
        projectCost: '10,881,324.00',
        workerWage: '4,321,150.00'
    },
    '通信管线及设施搬迁工程': {
        company: '上海公路投资建设发展有限公司',
        dept: '第一事业部',
        project: 'G318沪青平公路（漕盈路-）',
        allSource: '3,504,855.00',
        fundPay: '3,504,855.00',
        fundPayCity: '3,504,855.00',
        cityFinance: '-',
        specialBond: '3,504,855.00',
        longBond: '-',
        certain: '3,504,855.00',
        estimate: '0.00',
        projectCost: '0.00',
        workerWage: '0.00'
    }
};

viewBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.stopPropagation(); // 阻止事件冒泡，避免触发父元素的点击事件

        // 检查按钮是在项目级别还是标段级别
        const sectionCard = this.closest('.section-card');
        const projectCard = this.closest('.project-card');

        if (sectionCard) {
            // 标段级别的按钮：显示标段详情
            const section = sectionCard.dataset.section;
            const data = sectionData[section] || {};
            document.getElementById('drawerTitle').textContent = `标段详情：${section}`;
            document.getElementById('drawerCompany').textContent = data.company || '-';
            document.getElementById('drawerDept').textContent = data.dept || '-';
            document.getElementById('drawerProject').textContent = data.project || '-';
            document.getElementById('drawerSection').textContent = section || '-';
            document.getElementById('drawerAllSource').textContent = data.allSource || '-';
            document.getElementById('drawerFundPay').textContent = data.fundPay || '-';
            document.getElementById('drawerFundPayCity').textContent = data.fundPayCity || '-';
            document.getElementById('drawerCityFinance').textContent = data.cityFinance || '-';
            document.getElementById('drawerSpecialBond').textContent = data.specialBond || '-';
            document.getElementById('drawerLongBond').textContent = data.longBond || '-';
            document.getElementById('drawerCertain').textContent = data.certain || '-';
            document.getElementById('drawerEstimate').textContent = data.estimate || '-';
            document.getElementById('drawerProjectCost').textContent = data.projectCost || '-';
            document.getElementById('drawerWorkerWage').textContent = data.workerWage || '-';
        } else if (projectCard) {
            // 项目级别的按钮：显示项目信息
            const projectName = projectCard.dataset.project;
            const companyName = projectCard.dataset.parent;
            document.getElementById('drawerTitle').textContent = `项目详情：${projectName}`;
            document.getElementById('drawerCompany').textContent = companyName || '-';
            document.getElementById('drawerDept').textContent = '-';
            document.getElementById('drawerProject').textContent = projectName || '-';
            document.getElementById('drawerSection').textContent = '-';
            // 项目级别的数据可以从项目卡片中提取，或者设置为默认值
            document.getElementById('drawerAllSource').textContent = '-';
            document.getElementById('drawerFundPay').textContent = '-';
            document.getElementById('drawerFundPayCity').textContent = '-';
            document.getElementById('drawerCityFinance').textContent = '-';
            document.getElementById('drawerSpecialBond').textContent = '-';
            document.getElementById('drawerLongBond').textContent = '-';
            document.getElementById('drawerCertain').textContent = '-';
            document.getElementById('drawerEstimate').textContent = '-';
            document.getElementById('drawerProjectCost').textContent = '-';
            document.getElementById('drawerWorkerWage').textContent = '-';
        } else {
            // 如果都不匹配，可能是公司级别的按钮，不处理或显示提示
            console.warn('未找到对应的卡片元素');
            return;
        }

        drawer.classList.add('open');
        mask.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
});

function closeDrawer() {
    drawer.classList.remove('open');
    mask.classList.remove('show');
    document.body.style.overflow = 'auto';
}
drawerClose.addEventListener('click', closeDrawer);
drawerCancel.addEventListener('click', closeDrawer);
mask.addEventListener('click', function (e) {
    if (e.target === mask) closeDrawer();
});

// 3. 抽屉标签页切换 - 保留原功能
tabItems.forEach(item => {
    item.addEventListener('click', function () {
        const tab = this.dataset.tab;
        tabItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        tabContents.forEach(content => content.classList.remove('active'));
        document.getElementById(`${tab}Tab`).classList.add('active');
    });
});

// 4. 筛选&搜索功能 - 保留原逻辑
companyFilter.addEventListener('change', function () {
    const val = this.value;
    document.querySelectorAll('.company-card').forEach(card => {
        card.style.display = !val || card.dataset.company === val ? 'block' : 'none';
    });
});
projectFilter.addEventListener('change', function () {
    const val = this.value;
    if (!val) return;
    const targetProject = document.querySelector(`.project-card[data-project="${val}"]`);
    if (!targetProject) return;
    const companyName = targetProject.dataset.parent;
    const companyCard = document.querySelector(`.company-card[data-company="${companyName}"]`);
    const companyProjectList = document.getElementById(`projectList_${companyName}`);
    companyCard.querySelector('.fold-icon').textContent = '-';
    companyProjectList.classList.remove('hidden');
    document.querySelectorAll('.project-card').forEach(card => {
        if (card.dataset.project === val) {
            card.classList.remove('hidden');
            const sectionList = document.getElementById(`sectionList_${val}`);
            card.querySelector('.fold-icon').textContent = '-';
            sectionList.classList.remove('hidden');
            sectionList.classList.remove('collapsed');
        } else {
            card.classList.add('hidden');
        }
    });
});
searchInput.addEventListener('input', function (e) {
    const keyword = e.target.value.trim().toLowerCase();
    if (!keyword) {
        document.querySelectorAll('.section-card').forEach(card => {
            card.style.display = 'block';
        });
        return;
    }
    document.querySelectorAll('.section-card').forEach(card => {
        const sectionName = card.dataset.section.toLowerCase();
        const isMatch = sectionName.includes(keyword);
        card.style.display = isMatch ? 'block' : 'none';
        if (isMatch) {
            const projectName = card.dataset.parent;
            const projectCard = document.querySelector(`.project-card[data-project="${projectName}"]`);
            const companyName = projectCard.dataset.parent;
            const companyCard = document.querySelector(`.company-card[data-company="${companyName}"]`);
            const companyProjectList = document.getElementById(`projectList_${companyName}`);
            const projectSectionList = document.getElementById(`sectionList_${projectName}`);
            companyCard.querySelector('.fold-icon').textContent = '-';
            companyProjectList.classList.remove('hidden');
            projectCard.querySelector('.fold-icon').textContent = '-';
            projectSectionList.classList.remove('hidden');
            projectSectionList.classList.remove('collapsed');
        }
    });
});

// 5. 导出功能 - 保留原提示
exportSummary.addEventListener('click', () => {
    alert('✅ 汇总表导出中...\n即将生成公司/项目级汇总Excel文件');
});
exportDetail.addEventListener('click', () => {
    alert('✅ 明细表导出中...\n即将生成全量标段明细Excel文件');
});

// 页面初始化
window.onload = function () {
    console.log('✅ 项目投资预算表（优化版）加载完成，功能全部可用');
};