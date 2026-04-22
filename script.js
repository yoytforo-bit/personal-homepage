// 平滑滾動到錨點
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 語言切換
let currentLanguage = 'zh_tw';

function switchLanguage(lang) {
    currentLanguage = lang;
    document.getElementById('lang-en').classList.toggle('active', lang === 'en');
    document.getElementById('lang-zh-tw').classList.toggle('active', lang === 'zh_tw');
    document.getElementById('lang-zh-cn').classList.toggle('active', lang === 'zh_cn');
    renderContent();
}

document.getElementById('lang-en').addEventListener('click', () => switchLanguage('en'));
document.getElementById('lang-zh-tw').addEventListener('click', () => switchLanguage('zh_tw'));
document.getElementById('lang-zh-cn').addEventListener('click', () => switchLanguage('zh_cn'));

// 動態渲染內容
function renderContent() {
    const data = resumeData[currentLanguage];

    // Update navigation links
    document.querySelectorAll('[data-nav]').forEach(link => {
        const navKey = link.getAttribute('data-nav');
        link.textContent = data.nav[navKey];
    });

    // Calculate total years
    const startDate = new Date(2015, 10, 1); // November 2015 (month is 0-based)
    const currentDate = new Date();
    const totalMonths = (currentDate.getFullYear() - startDate.getFullYear()) * 12 + (currentDate.getMonth() - startDate.getMonth());
    const totalYears = (totalMonths / 12).toFixed(1);

    // About
    document.getElementById('about-title').textContent = data.about.title;
    document.getElementById('about-content').textContent = data.about.content;

    // Summary
    document.getElementById('summary-title').textContent = data.summary.title;
    document.getElementById('summary-content').textContent = data.summary.content.replace('{total_years}', totalYears);

    // Skills
    document.getElementById('skills-title').textContent = data.skills.title;
    const skillsGrid = document.getElementById('skills-grid');
    skillsGrid.innerHTML = '';
    for (const [category, skills] of Object.entries(data.skills.categories)) {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'skill-category';
        categoryDiv.innerHTML = `<h3>${category}</h3>`;
        const skillList = document.createElement('div');
        skillList.className = 'skill-list';
        skills.forEach(skill => {
            const skillItem = document.createElement('div');
            skillItem.className = 'skill-item';
            skillItem.innerHTML = `<h4>${skill.name}</h4><p>${skill.desc}</p>`;
            skillList.appendChild(skillItem);
        });
        categoryDiv.appendChild(skillList);
        skillsGrid.appendChild(categoryDiv);
    }

    // Experience
    document.getElementById('experience-title').textContent = data.experience.title;
    const experienceContent = document.getElementById('experience-content');
    // Calculate total experience
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const totalExperience = `${years} 年 ${months} 個月`;
    experienceContent.innerHTML = `<p><strong>${data.experience.total}${totalExperience}</strong></p>`;
    data.experience.jobs.forEach(job => {
        const jobDiv = document.createElement('div');
        jobDiv.className = 'job';
        jobDiv.innerHTML = `<h3>${job.title} (${job.period})</h3>`;
        if (job.roles) {
            job.roles.forEach(role => {
                jobDiv.innerHTML += `<h4>${role.role} ${role.period ? '(' + role.period + ')' : ''}</h4><ul>${role.details.map(detail => `<li>${detail}</li>`).join('')}</ul>`;
            });
        } else {
            jobDiv.innerHTML += `<ul>${job.details.map(detail => `<li>${detail}</li>`).join('')}</ul>`;
        }
        experienceContent.appendChild(jobDiv);
    });

    // Education
    document.getElementById('education-title').textContent = data.education.title;
    const educationList = document.getElementById('education-list');
    educationList.innerHTML = '';
    data.education.list.forEach(edu => {
        const li = document.createElement('li');
        li.textContent = edu;
        educationList.appendChild(li);
    });

    // Activities
    document.getElementById('activities-title').textContent = data.activities.title;
    const activitiesList = document.getElementById('activities-list');
    activitiesList.innerHTML = '';
    data.activities.list.forEach(activity => {
        const li = document.createElement('li');
        li.textContent = activity;
        activitiesList.appendChild(li);
    });

    // Contact
    document.getElementById('contact-title').textContent = data.contact.title;
    const contactInfo = document.getElementById('contact-info');
    const labels = data.contact.labels;
    contactInfo.innerHTML = `
        <p><strong>${labels.email}</strong> ${data.contact.email}</p>
        <p><strong>${labels.linkedin}</strong> <a href="#">${data.contact.linkedin}</a></p>
        <p><strong>${labels.github}</strong> <a href="#">${data.contact.github}</a></p>
        <p><strong>${labels.phone}</strong> ${data.contact.phone}</p>
        <p><strong>${labels.location}</strong> ${data.contact.location}</p>
    `;
    document.getElementById('contact-btn').textContent = data.contact.btn;
    document.getElementById('contact-btn').href = `mailto:${data.contact.email}`;
}

// 簡單的動畫效果：當區塊進入視窗時添加類
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    observer.observe(section);
});

// 初始化渲染
document.addEventListener('DOMContentLoaded', renderContent);