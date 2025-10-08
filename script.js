// Helper to create an element for dynamic sections
function makeInputGroup(prefix, fields) {
    const wrapper = document.createElement('div');
    wrapper.className = 'border rounded p-2 mb-2';
    wrapper.innerHTML = fields.map(f => {
        return `<div class="mb-2"><input class="form-control" data-field="${f.name}" placeholder="${f.placeholder}" value="${f.value || ''}"></div>`
    }).join('') + `<div class="d-flex justify-content-end"><button class="btn btn-sm btn-danger removeBtn">Remove</button></div>`;
    return wrapper;
}

// Add initial empty sections
function addEducation(data) {
    const edList = document.getElementById('educationList');
    const fields = [
        { name: 'degree', placeholder: 'Degree & Institute (e.g. B.Tech — IIT Bombay)' },
        { name: 'period', placeholder: 'Period (e.g. 2021 - 2025)' },
        { name: 'details', placeholder: 'Additional details / grade / notes' }
    ];
    const node = makeInputGroup('edu', fields);
    if (data) {
        node.querySelector('[data-field="degree"]').value = data.degree || '';
        node.querySelector('[data-field="period"]').value = data.period || '';
        node.querySelector('[data-field="details"]').value = data.details || '';
    }
    node.querySelector('.removeBtn').onclick = () => node.remove();
    edList.appendChild(node);
}

function addExperience(data) {
    const list = document.getElementById('expList');
    const fields = [
        { name: 'role', placeholder: 'Role & Company (e.g. Web Intern — Acme Corp)' },
        { name: 'period', placeholder: 'Period (e.g. Jun 2024 - Aug 2024)' },
        { name: 'details', placeholder: 'Short bullet points / responsibilities' }
    ];
    const node = makeInputGroup('exp', fields);
    if (data) {
        node.querySelector('[data-field="role"]').value = data.role || '';
        node.querySelector('[data-field="period"]').value = data.period || '';
        node.querySelector('[data-field="details"]').value = data.details || '';
    }
    node.querySelector('.removeBtn').onclick = () => node.remove();
    list.appendChild(node);
}

function addProject(data) {
    const list = document.getElementById('projList');
    const fields = [
        { name: 'title', placeholder: 'Project title' },
        { name: 'link', placeholder: 'Link (GitHub / live demo) optional' },
        { name: 'description', placeholder: 'Short description & your role' }
    ];
    const node = makeInputGroup('proj', fields);
    if (data) {
        node.querySelector('[data-field="title"]').value = data.title || '';
        node.querySelector('[data-field="link"]').value = data.link || '';
        node.querySelector('[data-field="description"]').value = data.description || '';
    }
    node.querySelector('.removeBtn').onclick = () => node.remove();
    list.appendChild(node);
}

// Wire up add buttons
document.getElementById('addEdu').addEventListener('click', () => addEducation());
document.getElementById('addExp').addEventListener('click', () => addExperience());
document.getElementById('addProj').addEventListener('click', () => addProject());

// Initial single empty ones
addEducation(); addExperience(); addProject();

// Photo preview
const photoInput = document.getElementById('photoInput');
photoInput.addEventListener('change', e => {
    const f = e.target.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    const avatar = document.getElementById('avatar');
    avatar.src = url; avatar.style.display = 'block';
});

// Toggle template (simple light/dark accent change)
document.getElementById('toggleTemplate').addEventListener('click', () => {
    const preview = document.getElementById('printArea');
    preview.classList.toggle('bg-dark');
    preview.classList.toggle('text-white');
});

// Build preview from form
function buildPreview() {
    const name = document.getElementById('name').value || 'Your Name';
    const email = document.getElementById('email').value || '';
    const phone = document.getElementById('phone').value || '';
    document.getElementById('previewName').innerText = name;
    document.getElementById('previewContact').innerText = [email, phone].filter(Boolean).join(' • ');
    document.getElementById('previewSummary').innerText = document.getElementById('summary').value || 'A short summary will show here.';

    // Education
    const eduOut = document.getElementById('previewEducation'); eduOut.innerHTML = '';
    document.querySelectorAll('#educationList [data-field="degree"]').forEach((el, i) => {
        const degree = el.value.trim();
        const period = el.parentElement.parentElement.querySelector('[data-field="period"]').value.trim();
        const details = el.parentElement.parentElement.querySelector('[data-field="details"]').value.trim();
        if (degree || period || details) {
            const div = document.createElement('div');
            div.innerHTML = `<strong>${degree}</strong> <div class="muted">${period}</div><div>${details}</div>`;
            eduOut.appendChild(div);
        }
    });

    // Experience
    const expOut = document.getElementById('previewExperience'); expOut.innerHTML = '';
    document.querySelectorAll('#expList [data-field="role"]').forEach((el) => {
        const role = el.value.trim();
        const period = el.parentElement.parentElement.querySelector('[data-field="period"]').value.trim();
        const details = el.parentElement.parentElement.querySelector('[data-field="details"]').value.trim();
        if (role || period || details) {
            const div = document.createElement('div');
            div.innerHTML = `<strong>${role}</strong> <div class="muted">${period}</div><div>${details}</div>`;
            expOut.appendChild(div);
        }
    });

    // Projects
    const projOut = document.getElementById('previewProjects'); projOut.innerHTML = '';
    document.querySelectorAll('#projList [data-field="title"]').forEach((el) => {
        const title = el.value.trim();
        const link = el.parentElement.parentElement.querySelector('[data-field="link"]').value.trim();
        const desc = el.parentElement.parentElement.querySelector('[data-field="description"]').value.trim();
        if (title || link || desc) {
            const div = document.createElement('div');
            div.innerHTML = `<strong>${title}</strong> ${link ? `<a href="${link}" target="_blank" class="ms-2">(link)</a>` : ''}<div>${desc}</div>`;
            projOut.appendChild(div);
        }
    });

    // Skills
    const skillsRaw = document.getElementById('skills').value || '';
    const skillsOut = document.getElementById('previewSkills'); skillsOut.innerHTML = '';
    skillsRaw.split(',').map(s => s.trim()).filter(Boolean).forEach(s => {
        const sp = document.createElement('span'); sp.className = 'chip'; sp.innerText = s; skillsOut.appendChild(sp);
    });
}

// Update preview button
document.getElementById('previewBtn').addEventListener('click', buildPreview);

// Also update live when typing a few core fields
['name', 'email', 'phone', 'summary', 'skills'].forEach(id => {
    document.getElementById(id).addEventListener('input', buildPreview);
});

// Reset
document.getElementById('resetBtn').addEventListener('click', () => {
    if (!confirm('Reset form and preview?')) return;
    document.getElementById('portfolioForm').reset();
    document.getElementById('avatar').style.display = 'none';
    document.getElementById('educationList').innerHTML = '';
    document.getElementById('expList').innerHTML = '';
    document.getElementById('projList').innerHTML = '';
    addEducation(); addExperience(); addProject();
    buildPreview();
});

// PDF Export using html2canvas + jsPDF
document.getElementById('downloadPdf').addEventListener('click', async () => {
    const printArea = document.getElementById('printArea');
    // Make a clone and set a width that's print-friendly
    const originalWidth = printArea.offsetWidth;
    const clone = printArea.cloneNode(true);
    clone.style.width = '800px'; // fixed width for good quality
    clone.style.padding = '30px';
    clone.style.boxSizing = 'border-box';
    clone.style.background = window.getComputedStyle(printArea).backgroundColor || '#fff';

    const wrapper = document.createElement('div');
    wrapper.style.position = 'fixed'; wrapper.style.left = '-9999px'; wrapper.appendChild(clone);
    document.body.appendChild(wrapper);

    try {
        const canvas = await html2canvas(clone, { scale: 2, useCORS: true, windowWidth: clone.scrollWidth });
        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({ unit: 'px', format: [canvas.width, canvas.height] });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        // Save
        pdf.save((document.getElementById('name').value || 'portfolio') + '.pdf');
    } catch (err) {
        console.error(err);
        alert('PDF generation failed — try a different browser or reduce image sizes.');
    } finally {
        wrapper.remove();
    }
});

// Build initial preview
buildPreview();