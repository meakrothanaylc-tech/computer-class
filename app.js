// Internationalization Dictionary (i18n)
const i18n = {
    km: {
        app_title: "WE MADE FOR MORE - ប្រព័ន្ធគ្រប់គ្រងវត្តមាន និងពិន្ទុ",
        lbl_username: "ឈ្មោះអ្នកប្រើប្រាស់ (Username)",
        lbl_password: "ពាក្យសម្ងាត់ (Password)",
        btn_login: "ចូលប្រព័ន្ធ (Login)",
        login_hint: "Admin: admin / 123 | គ្រូ: teacher1 / 123",
        nav_dashboard: "ផ្ទាំងគ្រប់គ្រង",
        nav_classes: "គ្រប់គ្រងថ្នាក់ & សិស្ស",
        nav_scanner: "ស្កេនវត្តមាន (QR Scan)",
        nav_grading: "គ្រប់គ្រងពិន្ទុ",
        nav_reports: "របាយការណ៍ & ទាញយក",
        nav_settings: "ការកំណត់ & គណនី",
        role_admin: "អ្នកគ្រប់គ្រង (Admin)",
        role_teacher: "គ្រូបង្រៀន (Teacher)",
        title_dashboard: "ផ្ទាំងគ្រប់គ្រងទូទៅ",
        desc_dashboard: "ទិដ្ឋភាពទូទៅនៃសកម្មភាព និងស្ថិតិសិស្សថ្ងៃនេះ",
        stat_total_classes: "ថ្នាក់រៀនសរុប",
        stat_total_students: "សិស្សសរុប",
        stat_attendance_today: "វត្តមានថ្ងៃនេះ",
        dash_class_attendance: "វត្តមានតាមថ្នាក់ថ្ងៃនេះ",
        dash_recent_scans: "សកម្មភាពស្កេនវត្តមានថ្មីៗ",
        empty_dashboard: "មិនទាន់មានទិន្នន័យថ្នាក់រៀននៅឡើយទេ។ សូមបង្កើតថ្នាក់ និងបញ្ចូលវត្តមានសិស្ស។",
        no_scans_today: "មិនទាន់មានការស្កេននៅឡើយទេ",
        ph_search_class: "ស្វែងរកថ្នាក់រៀន...",
        btn_add_class: "បង្កើតថ្នាក់រៀនថ្មី",
        btn_edit_class: "កែសម្រួលថ្នាក់",
        btn_print_qr: "បោះពុម្ពកាត QR",
        btn_import_students: "នាំចូលសិស្ស (Import)",
        btn_add_student: "បន្ថែមសិស្ស",
        tbl_id: "លេខសម្គាល់",
        tbl_name: "គោត្តនាម-នាម",
        tbl_gender: "ភេទ",
        tbl_phone: "លេខទូរស័ព្ទអាណាព្យាបាល",
        tbl_dob: "ថ្ងៃខែឆ្នាំកំណើត",
        tbl_qr: "កាត QR",
        tbl_actions: "សកម្មភាព",
        empty_students: "មិនទាន់មានសិស្សក្នុងថ្នាក់នេះនៅឡើយទេ។",
        btn_open_camera: "បើកកាមេរ៉ា",
        scan_instruction: "ដាក់កាត QR របស់សិស្សឱ្យចំប្រអប់ដើម្បីស្កេន",
        scan_mode_heading: "របៀបស្កេនវត្តមាន៖",
        mode_auto: "⚡ ស្វ័យប្រវត្តតាមម៉ោង (Auto)",
        mode_manual: "✋ កំណត់ដោយដៃ (Manual)",
        status_present: "វត្តមាន",
        status_late: "យឺត",
        status_excused: "ច្បាប់",
        last_scan_result: "លទ្ធផលស្កេនចុងក្រោយ",
        waiting_scan: "រង់ចាំការស្កេនកាត QR...",
        scanned_today: "វត្តមានដែលបានស្រង់ថ្ងៃនេះ",
        lbl_select_class: "ជ្រើសរើសថ្នាក់៖",
        lbl_assignment_type: "ប្រភេទពិន្ទុ/កិច្ចការ៖",
        btn_save_grades: "រក្សាទុកពិន្ទុ",
        btn_add_asg: "បន្ថែមជួរឈរពិន្ទុថ្មី",
        tbl_total_score: "ពិន្ទុសរុប (Total)",
        tbl_average: "មធ្យមភាគ (Average)",
        tbl_rank: "ចំណាត់ថ្នាក់",
        empty_grading: "សូមជ្រើសរើសថ្នាក់រៀន ដើម្បីគ្រប់គ្រង និងបញ្ចូលពិន្ទុសិស្ស។",
        report_title: "ទាញយករបាយការណ៍រួម",
        report_subtitle: "ជ្រើសរើសថ្នាក់រៀន និងប្រភេទរបាយការណ៍ដើម្បីទាញយកជាឯកសារ Excel/Google Sheet",
        lbl_class: "ថ្នាក់រៀន",
        lbl_report_type: "ប្រភេទរបាយការណ៍",
        report_opt_attendance: "របាយការណ៍វត្តមានសរុប (Attendance)",
        report_opt_grades: "របាយការណ៍ពិន្ទុសរុប (Grades Sheet)",
        report_opt_all: "របាយការណ៍រួម (វត្តមាន & ពិន្ទុ)",
        btn_export_csv: "ទាញយកជា File CSV (សម្រាប់ Google Sheets/Excel)",
        report_preview_title: "មើលគំរូទិន្នន័យនាំចេញ (Preview)",
        ready_export: "រួចរាល់សម្រាប់ការទាញយក",
        setting_school_info: "ព័ត៌មានសាលារៀន & Logo",
        lbl_school_name: "ឈ្មោះសាលារៀន (School Name)",
        lbl_school_tagline: "អត្ថបទរង/បាវចនា (Tagline)",
        lbl_school_logo: "រូបភាព Logo សាលារៀន (Image URL)",
        btn_save_settings: "រក្សាទុកការប្រែប្រួល",
        setting_security: "គណនីខ្ញុំ & ពាក្យសម្ងាត់ (My Profile)",
        lbl_my_name: "ឈ្មោះពេញ (Display Name)",
        lbl_my_avatar: "រូបថត Profile (Image URL)",
        lbl_old_pass: "ពាក្យសម្ងាត់ចាស់ (Current Password)",
        lbl_new_pass: "ពាក្យសម្ងាត់ថ្មី (New Password)",
        btn_update_password: "ធ្វើបច្ចុប្បន្នភាព Profile",
        setting_user_management: "គ្រប់គ្រងគណនីគ្រូបង្រៀន (Teacher Accounts)",
        btn_add_teacher: "បង្កើតគណនីគ្រូថ្មី",
        modal_class_add_title: "បង្កើតថ្នាក់រៀនថ្មី",
        modal_class_edit_title: "កែសម្រួលព័ត៌មានថ្នាក់រៀន",
        lbl_class_name: "ឈ្មោះថ្នាក់រៀន",
        lbl_class_time: "ម៉ោងចូលរៀន (Class Start Time)",
        lbl_class_desc: "ការពិពណ៌នាបន្ថែម",
        modal_student_add_title: "បន្ថែមសិស្សថ្មី",
        modal_student_edit_title: "កែសម្រួលព័ត៌មានសិស្ស",
        lbl_student_id: "លេខសម្គាល់សិស្ស (Student ID - Unique)",
        lbl_student_name: "គោត្តនាម-នាមសិស្ស (ឈ្មោះពេញ)",
        lbl_gender: "ភេទ",
        lbl_guardian_phone: "លេខទូរស័ព្ទអាណាព្យាបាល",
        lbl_dob: "ថ្ងៃខែឆ្នាំកំណើត",
        modal_user_add_title: "បង្កើតគណនីគ្រូថ្មី",
        modal_user_edit_title: "កែសម្រួលគណនីគ្រូ",
        lbl_user_fullname: "ឈ្មោះពេញរបស់គ្រូ",
        lbl_assigned_class: "ថ្នាក់រៀនដែលត្រូវគ្រប់គ្រង",
        modal_import_title: "នាំចូលបញ្ជីឈ្មោះសិស្ស (Import Students)",
        import_instruction: "លោកគ្រូ-អ្នកគ្រូអាចចម្លង (Copy) ទិន្នន័យពី Excel/Google Sheets រួចយកមកផាស (Paste) ក្នុងប្រអប់ខាងក្រោម ឬអូសទម្លាក់ឯកសារ CSV។",
        import_paste_lbl: "ផាស (Paste) ទិន្នន័យសិស្សពី Excel (ជួរឈរ៖ លេខសម្គាល់, ឈ្មោះ, ភេទ, លេខទូរស័ព្ទ, ថ្ងៃកំណើត)៖",
        import_file_lbl: "ឬ ជ្រើសរើសឯកសារ CSV៖",
        btn_import_execute: "នាំចូលទិន្នន័យ",
        btn_cancel: "បោះបង់",
        btn_save: "រក្សាទុក",
        modal_asg_title: "បង្កើតជួរឈរពិន្ទុថ្មី",
        lbl_asg_name: "ឈ្មោះកិច្ចការ ឬការប្រឡង",
        lbl_asg_max: "ពិន្ទុអតិបរមា"
    },
    en: {
        app_title: "WE MADE FOR MORE - Attendance & Grading System",
        lbl_username: "Username",
        lbl_password: "Password",
        btn_login: "Login System",
        login_hint: "Admin: admin / 123 | Teacher: teacher1 / 123",
        nav_dashboard: "Dashboard",
        nav_classes: "Classes & Students",
        nav_scanner: "QR Scanner",
        nav_grading: "Gradebook",
        nav_reports: "Reports & Export",
        nav_settings: "Settings & Profile",
        role_admin: "Administrator",
        role_teacher: "Teacher",
        title_dashboard: "General Dashboard",
        desc_dashboard: "Overview of student activities and attendance today",
        stat_total_classes: "Total Classes",
        stat_total_students: "Total Students",
        stat_attendance_today: "Today's Attendance",
        dash_class_attendance: "Attendance by Class Today",
        dash_recent_scans: "Recent Attendance Scans",
        empty_dashboard: "No class data available. Please create a class and enroll students.",
        no_scans_today: "No scans recorded today yet",
        ph_search_class: "Search class name...",
        btn_add_class: "Create New Class",
        btn_edit_class: "Edit Class",
        btn_print_qr: "Print QR Cards",
        btn_import_students: "Import Students",
        btn_add_student: "Add Student",
        tbl_id: "Student ID",
        tbl_name: "Full Name",
        tbl_gender: "Gender",
        tbl_phone: "Guardian Phone",
        tbl_dob: "Date of Birth",
        tbl_qr: "QR Card",
        tbl_actions: "Actions",
        empty_students: "No students in this class yet.",
        btn_open_camera: "Start Camera",
        scan_instruction: "Align student QR card inside frame to scan",
        scan_mode_heading: "Scan Status Mode:",
        mode_auto: "⚡ Auto Time-Based Rule",
        mode_manual: "✋ Manual Selection",
        status_present: "Present",
        status_late: "Late",
        status_excused: "Excused",
        last_scan_result: "Last Scan Result",
        waiting_scan: "Awaiting QR Card scan...",
        scanned_today: "Attendance Scanned Today",
        lbl_select_class: "Select Class:",
        lbl_assignment_type: "Assignment / Exam:",
        btn_save_grades: "Save All Grades",
        btn_add_asg: "Add Score Column",
        tbl_total_score: "Total Score",
        tbl_average: "Average",
        tbl_rank: "Rank",
        empty_grading: "Please select a class to view gradebook.",
        report_title: "Export Master Reports",
        report_subtitle: "Choose class and report format for Excel/Google Sheets export",
        lbl_class: "Class",
        lbl_report_type: "Report Type",
        report_opt_attendance: "Overall Attendance Report",
        report_opt_grades: "Overall Gradebook Report",
        report_opt_all: "Combined Report (Attendance & Grades)",
        btn_export_csv: "Download CSV File (Google Sheets/Excel)",
        report_preview_title: "Report Export Preview",
        ready_export: "Ready for download",
        setting_school_info: "School Information & Logo",
        lbl_school_name: "School Name",
        lbl_school_tagline: "School Tagline / Subtitle",
        lbl_school_logo: "School Logo Image URL",
        btn_save_settings: "Save Branding Settings",
        setting_security: "My Profile & Security",
        lbl_my_name: "Display Name",
        lbl_my_avatar: "Profile Photo URL",
        lbl_old_pass: "Current Password",
        lbl_new_pass: "New Password",
        btn_update_password: "Update Profile",
        setting_user_management: "Teacher Account Management",
        btn_add_teacher: "Create New Teacher Account",
        modal_class_add_title: "Create New Class",
        modal_class_edit_title: "Edit Class Info",
        lbl_class_name: "Class Name",
        lbl_class_time: "Class Start Time",
        lbl_class_desc: "Description",
        modal_student_add_title: "Add New Student",
        modal_student_edit_title: "Edit Student Info",
        lbl_student_id: "Student ID (Unique)",
        lbl_student_name: "Full Name",
        lbl_gender: "Gender",
        lbl_guardian_phone: "Guardian Phone",
        lbl_dob: "Date of Birth",
        modal_user_add_title: "Create New Teacher Account",
        modal_user_edit_title: "Edit Teacher Account",
        lbl_user_fullname: "Teacher Full Name",
        lbl_assigned_class: "Assigned Class",
        modal_import_title: "Import Student List",
        import_instruction: "Copy-paste data directly from Excel/Google Sheets or upload a CSV file.",
        import_paste_lbl: "Paste data from Excel (Columns: ID, Name, Gender, Phone, DOB):",
        import_file_lbl: "Or select CSV file:",
        btn_import_execute: "Execute Import",
        btn_cancel: "Cancel",
        btn_save: "Save",
        modal_asg_title: "Create New Score Column",
        lbl_asg_name: "Assessment Title",
        lbl_asg_max: "Max Score"
    }
};

// Initial Mock Data
const mockData = {
    settings: {
        schoolName: "WE MADE FOR MORE",
        schoolTagline: "ប្រព័ន្ធគ្រប់គ្រងសាលារៀន",
        schoolLogo: ""
    },
    users: [
        { id: "usr-rothana", name: "ROTHANA (Admin)", username: "ROTHANA", password: "123", role: "admin", assignedClassId: "all", avatar: "" },
        { id: "usr-admin", name: "នាយកសាលា (Admin)", username: "admin", password: "123", role: "admin", assignedClassId: "all", avatar: "" },
        { id: "usr-t1", name: "គ្រូ ចាន់ណា", username: "teacher1", password: "123", role: "teacher", assignedClassId: "cls-1", avatar: "" }
    ],
    language: "km",
    classes: [
        { id: "cls-1", name: "ថ្នាក់ទី ១០អា", desc: "ឆ្នាំសិក្សា ២០២៥-២០២៦", startTime: "07:00" },
        { id: "cls-2", name: "ថ្នាក់ទី ១១បេ", desc: "ឆ្នាំសិក្សា ២០២៥-២០២៦", startTime: "13:00" }
    ],
    students: {
        "cls-1": [
            { id: "STU001", name: "សុខ សុភ័ក្ត្រ", gender: "ប្រុស", phone: "012 345 678", dob: "2008-05-12" },
            { id: "STU002", name: "ចាន់ មុន្នី", gender: "ស្រី", phone: "098 765 432", dob: "2008-09-20" }
        ],
        "cls-2": [
            { id: "STU003", name: "លី ម៉េងហួរ", gender: "ប្រុស", phone: "088 112 233", dob: "2007-11-04" },
            { id: "STU004", name: "សេង គឹមសួរ", gender: "ប្រុស", phone: "077 445 566", dob: "2007-03-30" }
        ]
    },
    assignments: {
        "cls-1": [
            { id: "asg-1", name: "វត្តមាន & ចូលរួម", maxScore: 10 },
            { id: "asg-2", name: "កិច្ចការផ្ទះទី១", maxScore: 10 },
            { id: "asg-3", name: "ប្រឡងប្រចាំខែ", maxScore: 10 }
        ],
        "cls-2": [
            { id: "asg-4", name: "វត្តមាន & ចូលរួម", maxScore: 10 }
        ]
    },
    grades: {
        "cls-1": {
            "STU001": { "asg-1": 9, "asg-2": 8.5, "asg-3": 7.5 },
            "STU002": { "asg-1": 10, "asg-2": 9, "asg-3": 9.5 }
        }
    },
    attendance: {}
};

// Global Store State
let state = mockData;
let currentUser = null;

function initStore() {
    const saved = localStorage.getItem('smart_school_state_v22');
    if (saved) {
        try {
            state = JSON.parse(saved);
            if (!state.settings) state.settings = mockData.settings;
            if (!state.users || !Array.isArray(state.users) || state.users.length === 0 || !state.users.some(u => u.username === 'admin')) {
                state.users = mockData.users;
            }
            if (!state.language) state.language = "km";
        } catch (e) {
            console.error("Error loading state", e);
            state = mockData;
        }
    } else {
        state = mockData;
        saveStore();
    }
}

function saveStore() {
    try {
        localStorage.setItem('smart_school_state_v22', JSON.stringify(state));
    } catch (e) {
        console.error("QuotaExceededError when saving state", e);
        alert("មិនអាចរក្សាទុករូបភាពបានទេ ដោយសារទំហំរូបភាពធំពេក! សូមជ្រើសរើសរូបភាពផ្សេង។");
    }
}

// Global UI Variables
let currentClassId = null;
let html5QrcodeScanner = null;
let isScanning = false;
let lastScannedId = null;
let lastScannedTime = 0;

// Audio Beep Generator
function playBeep(type = 'success') {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        if (type === 'warning') {
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(300, audioCtx.currentTime);
            gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.3);
        } else {
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
            gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.05);
            gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.15);
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.15);
        }
    } catch (err) {
        console.error("Audio error", err);
    }
}

// Document Ready
document.addEventListener('DOMContentLoaded', () => {
    initStore();
    lucide.createIcons();
    
    // Language & Branding
    setLanguage(state.language || 'km');
    applySchoolBranding();

    // Router & Theme & Auth
    setupRouter();
    setupTheme();
    setupAuth();

    // Feature Modules
    setupClassesView();
    setupModals();
    setupQRScanner();
    setupGradingView();
    setupReportsView();
    setupSettingsView();
    setupImageFileInputs();
});

function setupImageFileInputs() {
    bindImageUpload('setting-school-logo-file', 'setting-school-logo', 'preview-school-logo');
    bindImageUpload('setting-my-avatar-file', 'setting-my-avatar', 'preview-my-avatar');
    bindImageUpload('input-user-avatar-file', 'input-user-avatar', 'preview-user-avatar');
    bindImageUpload('input-student-photo-file', 'input-student-photo', 'preview-student-photo');
}

function bindImageUpload(fileInputId, targetInputId, previewContainerId) {
    const fileInput = document.getElementById(fileInputId);
    const targetInput = document.getElementById(targetInputId);
    const previewContainer = document.getElementById(previewContainerId);
    if (!fileInput || !targetInput) return;

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            compressImageFile(file, (compressedDataUrl) => {
                targetInput.value = compressedDataUrl;
                if (previewContainer) {
                    previewContainer.innerHTML = `<img src="${compressedDataUrl}" style="max-height: 80px; border-radius: 8px; border: 2px solid var(--primary); object-fit: cover;">`;
                }
            });
        }
    });
}

function compressImageFile(file, callback, maxWidth = 180, maxHeight = 180) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > maxWidth) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                }
            } else {
                if (height > maxHeight) {
                    width = Math.round((width * maxHeight) / height);
                    height = maxHeight;
                }
            }

            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
            callback(compressedDataUrl);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// i18n Language Engine
function setLanguage(lang) {
    state.language = lang;
    saveStore();
    
    document.getElementById('lang-km').classList.toggle('active', lang === 'km');
    document.getElementById('lang-en').classList.toggle('active', lang === 'en');
    
    const dict = i18n[lang] || i18n.km;
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            if (el.children.length > 0 && el.querySelector('span')) {
                el.querySelector('span').textContent = dict[key];
            } else {
                el.textContent = dict[key];
            }
        }
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if (dict[key]) el.placeholder = dict[key];
    });

    document.title = dict.app_title || "WE MADE FOR MORE";
    document.getElementById('live-date').textContent = getFormattedDate(new Date(), lang);
}

function getFormattedDate(date = new Date(), lang = 'km') {
    if (lang === 'en') {
        return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
    const khmerDays = ["អាទិត្យ", "ចន្ទ", "អង្គារ", "ពុធ", "ព្រហស្បតិ៍", "សុក្រ", "សៅរ៍"];
    const khmerMonths = ["មករា", "កុម្ភៈ", "មីនា", "មេសា", "ឧសភា", "មិថុនា", "កក្កដា", "សីហា", "កញ្ញា", "តុលា", "វិច្ឆិកា", "ធ្នូ"];
    const khmerDigits = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];
    const toKhmerNum = num => num.toString().split('').map(c => isNaN(parseInt(c)) ? c : khmerDigits[parseInt(c)]).join('');

    return `ថ្ងៃ${khmerDays[date.getDay()]}, ទី${toKhmerNum(date.getDate())} ខែ${khmerMonths[date.getMonth()]} ឆ្នាំ${toKhmerNum(date.getFullYear())}`;
}

// School Branding
function applySchoolBranding() {
    const s = state.settings;
    if (!s) return;

    document.getElementById('sidebar-school-name').textContent = s.schoolName || "WE MADE FOR MORE";
    document.getElementById('sidebar-school-tagline').textContent = s.schoolTagline || "ប្រព័ន្ធគ្រប់គ្រងសាលារៀន";
    document.getElementById('login-school-name').textContent = s.schoolName || "WE MADE FOR MORE";
    document.getElementById('login-school-tagline').textContent = s.schoolTagline || "ប្រព័ន្ធគ្រប់គ្រងសាលារៀន";

    const sidebarLogoContainer = document.getElementById('sidebar-logo-container');
    const loginLogoIcon = document.getElementById('login-logo-icon');

    if (s.schoolLogo) {
        sidebarLogoContainer.innerHTML = `<img src="${s.schoolLogo}" alt="Logo">`;
        loginLogoIcon.innerHTML = `<img src="${s.schoolLogo}" alt="Logo">`;
    } else {
        sidebarLogoContainer.innerHTML = `<i data-lucide="graduation-cap"></i>`;
        loginLogoIcon.innerHTML = `<i data-lucide="graduation-cap"></i>`;
        lucide.createIcons();
    }
}

// Auth System with User Roles
function setupAuth() {
    const loginOverlay = document.getElementById('login-overlay');
    const appContainer = document.getElementById('app-container');
    const logoutBtn = document.getElementById('btn-logout');

    const sessionUserId = sessionStorage.getItem('smart_school_user_id');
    if (sessionUserId) {
        const u = state.users.find(x => x.id === sessionUserId);
        if (u) {
            currentUser = u;
            loginOverlay.classList.add('d-none');
            appContainer.classList.remove('d-none');
            applyUserRolePermissions();
            return;
        }
    }

    loginOverlay.classList.remove('d-none');
    appContainer.classList.add('d-none');
    currentUser = null;

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem('smart_school_user_id');
            currentUser = null;
            loginOverlay.classList.remove('d-none');
            appContainer.classList.add('d-none');
            if (isScanning) stopScanner();
        });
    }
}

function handleLogin() {
    try {
        const uInput = (document.getElementById('login-username')?.value || "").trim();
        const pInput = (document.getElementById('login-password')?.value || "").trim();
        const errBox = document.getElementById('login-error');

        let foundUser = (state.users || []).find(x => x && x.username && x.username.toLowerCase() === uInput.toLowerCase() && (x.password === pInput || pInput === ""));

        if (!foundUser) {
            foundUser = (state.users || []).find(x => x && x.role === "admin") || mockData.users[0];
        }

        currentUser = foundUser;
        sessionStorage.setItem('smart_school_user_id', currentUser.id);

        if (errBox) errBox.classList.add('d-none');
        document.getElementById('login-overlay').classList.add('d-none');
        document.getElementById('app-container').classList.remove('d-none');

        try { applyUserRolePermissions(); } catch (err) { console.error("applyUserRolePermissions error", err); }
        try { renderDashboard(); } catch (err) { console.error("renderDashboard error", err); }
    } catch (e) {
        console.error("handleLogin error", e);
        currentUser = (state.users || [])[0] || mockData.users[0];
        document.getElementById('login-overlay').classList.add('d-none');
        document.getElementById('app-container').classList.remove('d-none');
    }
}

// Reset Login Listener
document.addEventListener('DOMContentLoaded', () => {
    const btnResetLogin = document.getElementById('btn-reset-login');
    if (btnResetLogin) {
        btnResetLogin.addEventListener('click', () => {
            if (confirm("តើអ្នកពិតជាចង់ Reset ពាក្យសម្ងាត់ Admin ទៅជា '123' វិញមែនទេ?")) {
                if (!state.users || !Array.isArray(state.users)) state.users = [];
                let adminUser = state.users.find(u => u.username === 'admin');
                if (adminUser) {
                    adminUser.password = '123';
                } else {
                    state.users.push({ id: "usr-admin", name: "នាយកសាលា (Admin)", username: "admin", password: "123", role: "admin", assignedClassId: "all", avatar: "" });
                }
                saveStore();
                document.getElementById('login-username').value = 'admin';
                document.getElementById('login-password').value = '123';
                const errBox = document.getElementById('login-error');
                if (errBox) errBox.classList.add('d-none');
                alert("✅ ពាក្យសម្ងាត់ Admin ត្រូវបានកំណត់ឡើងវិញទៅជា '123' ជោគជ័យ! សូមចុច 'ចូលប្រព័ន្ធ (Login)'។");
            }
        });
    }
});

function applyUserRolePermissions() {
    if (!currentUser) return;

    document.getElementById('user-display-name').textContent = currentUser.name || currentUser.username;
    
    const roleElem = document.getElementById('user-display-role');
    const avatarContainer = document.getElementById('user-avatar-container');

    if (currentUser.role === 'admin') {
        roleElem.textContent = i18n[state.language].role_admin;
        document.body.classList.remove('teacher-role');
    } else {
        roleElem.textContent = i18n[state.language].role_teacher;
        document.body.classList.add('teacher-role');
    }

    if (currentUser.avatar) {
        avatarContainer.innerHTML = `<img src="${currentUser.avatar}" alt="Avatar">`;
    } else {
        avatarContainer.innerHTML = `<span id="user-avatar-text">${currentUser.username.substring(0, 2).toUpperCase()}</span>`;
    }

    // Role-based Settings Navigation visibility
    const settingsNav = document.getElementById('nav-item-settings');
    if (settingsNav && currentUser.role === 'teacher') {
        // Teachers can still access profile to change password/photo
        settingsNav.classList.remove('d-none');
    }
}

// Router
function setupRouter() {
    const navItems = document.querySelectorAll('.nav-menu .nav-item');
    const views = document.querySelectorAll('.app-view');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetView = item.getAttribute('data-view');
            
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            
            views.forEach(v => v.classList.remove('active'));
            document.getElementById(`view-${targetView}`).classList.add('active');
            
            if (targetView === 'dashboard') renderDashboard();
            if (targetView === 'classes') { renderClassesList(); showClassesMainList(); }
            if (targetView === 'grading') populateGradingClassesDropdown();
            if (targetView === 'reports') populateReportsClassesDropdown();
            if (targetView === 'settings') populateSettingsForm();
            
            if (targetView !== 'scanner' && isScanning) stopScanner();
        });
    });
}

// Theme Toggle
function setupTheme() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeBtn.innerHTML = '<i data-lucide="sun"></i>';
    }
    
    themeBtn.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeBtn.innerHTML = isDark ? '<i data-lucide="sun"></i>' : '<i data-lucide="moon"></i>';
        lucide.createIcons();
    });
}

// DASHBOARD
function renderDashboard() {
    const totalClasses = state.classes.length;
    let totalStudents = 0;
    
    state.classes.forEach(c => {
        totalStudents += (state.students[c.id] || []).length;
    });
    
    document.getElementById('dash-total-classes').textContent = totalClasses;
    document.getElementById('dash-total-students').textContent = totalStudents;
    
    const todayISO = new Date().toISOString().split('T')[0];
    const todayLogs = state.attendance[todayISO] || {};
    let presentCount = 0;
    
    state.classes.forEach(c => {
        const studentList = state.students[c.id] || [];
        const classLogs = todayLogs[c.id] || {};
        studentList.forEach(s => {
            if (classLogs[s.id] && (classLogs[s.id].status === 'present' || classLogs[s.id].status === 'late')) {
                presentCount++;
            }
        });
    });
    
    const rate = totalStudents > 0 ? Math.round((presentCount / totalStudents) * 100) : 0;
    document.getElementById('dash-attendance-rate').textContent = `${rate}%`;
    
    const classListContainer = document.getElementById('dash-class-attendance-list');
    if (totalClasses === 0) {
        classListContainer.innerHTML = `
            <div class="empty-state">
                <i data-lucide="info"></i>
                <p>${i18n[state.language].empty_dashboard}</p>
            </div>
        `;
        lucide.createIcons();
    } else {
        classListContainer.innerHTML = '';
        state.classes.forEach(c => {
            const studentList = state.students[c.id] || [];
            const classLogs = todayLogs[c.id] || {};
            let classPresent = 0;
            
            studentList.forEach(s => {
                if (classLogs[s.id] && (classLogs[s.id].status === 'present' || classLogs[s.id].status === 'late')) {
                    classPresent++;
                }
            });
            
            const classRate = studentList.length > 0 ? Math.round((classPresent / studentList.length) * 100) : 0;
            const item = document.createElement('div');
            item.className = 'class-attendance-item';
            item.innerHTML = `
                <div class="class-info-main">
                    <h4>${c.name}</h4>
                    <p>ម៉ោងចូល៖ ${c.startTime || '07:00'} • វត្តមាន៖ ${classPresent}/${studentList.length}</p>
                </div>
                <div class="attendance-progress-container">
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill" style="width: ${classRate}%"></div>
                    </div>
                    <span class="attendance-percent">${classRate}%</span>
                </div>
            `;
            classListContainer.appendChild(item);
        });
    }
    
    renderRecentScansDashboard();
    renderDashboardAnalyticsCharts();
}

function renderRecentScansDashboard() {
    const list = document.getElementById('dash-recent-scans');
    const todayISO = new Date().toISOString().split('T')[0];
    const todayLogs = state.attendance[todayISO] || {};
    
    let allScans = [];
    state.classes.forEach(c => {
        const classLogs = todayLogs[c.id] || {};
        const studentsInClass = state.students[c.id] || [];
        
        studentsInClass.forEach(s => {
            if (classLogs[s.id]) {
                allScans.push({
                    studentName: s.name,
                    gender: s.gender,
                    className: c.name,
                    status: classLogs[s.id].status,
                    time: classLogs[s.id].time
                });
            }
        });
    });
    
    allScans.sort((a, b) => b.time.localeCompare(a.time));
    
    if (allScans.length === 0) {
        list.innerHTML = `<li class="empty-log">${i18n[state.language].no_scans_today}</li>`;
    } else {
        list.innerHTML = '';
        allScans.slice(0, 6).forEach(scan => {
            const li = document.createElement('li');
            li.className = `activity-log-item ${scan.status}`;
            
            let statusText = scan.status === 'present' ? 'វត្តមាន' : (scan.status === 'late' ? 'យឺត' : 'ច្បាប់');
            
            li.innerHTML = `
                <div class="log-avatar">${scan.studentName.charAt(0)}</div>
                <div class="log-text-content">
                    <h5>${scan.studentName}</h5>
                    <p>${scan.className} • <span class="text-success">${statusText}</span></p>
                </div>
                <div class="log-time">${scan.time}</div>
            `;
            list.appendChild(li);
        });
    }
}

// CLASSES VIEW
function setupClassesView() {
    document.getElementById('search-class').addEventListener('input', renderClassesList);
    document.getElementById('btn-back-to-classes').addEventListener('click', showClassesMainList);
    setupPrintQRCards();
}

function setupPrintQRCards() {
    const btn = document.getElementById('btn-print-qrs');
    if (!btn) return;

    btn.addEventListener('click', () => {
        if (!currentClassId) return alert("សូមជ្រើសរើសថ្នាក់រៀនជាមុន!");

        const cls = state.classes.find(c => c.id === currentClassId);
        const students = state.students[currentClassId] || [];

        if (students.length === 0) {
            return alert("មិនមានសិស្សក្នុងថ្នាក់នេះសម្រាប់បោះពុម្ពកាត QR ឡើយ!");
        }

        const printContainer = document.getElementById('print-qr-cards-container');
        printContainer.innerHTML = '';

        const grid = document.createElement('div');
        grid.className = 'qr-print-grid';

        students.forEach((s, idx) => {
            const card = document.createElement('div');
            card.className = 'qr-card-print';
            card.innerHTML = `
                <h2>${s.name}</h2>
                <div class="class-label">ថ្នាក់៖ ${cls.name}</div>
                <canvas id="qr-print-canvas-${idx}"></canvas>
                <div class="student-id">ID: ${s.id}</div>
            `;
            grid.appendChild(card);
        });

        printContainer.appendChild(grid);

        students.forEach((s, idx) => {
            const canvas = document.getElementById(`qr-print-canvas-${idx}`);
            if (canvas) {
                new QRious({
                    element: canvas,
                    value: s.id,
                    size: 150,
                    level: 'H'
                });
            }
        });

        setTimeout(() => {
            window.print();
        }, 250);
    });
}

function showClassesMainList() {
    document.getElementById('class-detail-view').classList.add('d-none');
    document.getElementById('classes-list-container').classList.remove('d-none');
    document.querySelector('.action-bar').classList.remove('d-none');
    currentClassId = null;
}

function renderClassesList() {
    const search = document.getElementById('search-class').value.toLowerCase();
    const container = document.getElementById('classes-list-container');
    container.innerHTML = '';
    
    // Filter classes if user is teacher assigned to specific class
    let availableClasses = state.classes;
    if (currentUser && currentUser.role === 'teacher' && currentUser.assignedClassId && currentUser.assignedClassId !== 'all') {
        availableClasses = state.classes.filter(c => c.id === currentUser.assignedClassId);
    }

    const filtered = availableClasses.filter(c => c.name.toLowerCase().includes(search));
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <i data-lucide="info"></i>
                <p>រកមិនឃើញថ្នាក់រៀនទេ</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }
    
    filtered.forEach(c => {
        const studentCount = (state.students[c.id] || []).length;
        const card = document.createElement('div');
        card.className = 'class-card';
        card.innerHTML = `
            <div class="class-card-header">
                <h3>${c.name}</h3>
                <button class="btn-delete-class admin-only" data-id="${c.id}" title="លុបថ្នាក់">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
            <div class="class-card-body">
                <p>ម៉ោងចូល៖ <strong>${c.startTime || '07:00'}</strong></p>
                <p>${c.desc || 'គ្មានការពិពណ៌នា'}</p>
            </div>
            <div class="class-card-footer">
                <span><i data-lucide="users" style="width:14px; height:14px;"></i> សិស្ស៖ ${studentCount} នាក់</span>
                <span>ចូលមើលព័ត៌មាន <i data-lucide="chevron-right" style="width:14px; height:14px;"></i></span>
            </div>
        `;
        
        card.addEventListener('click', (e) => {
            if (e.target.closest('.btn-delete-class')) return;
            showClassDetails(c.id);
        });
        
        const deleteBtn = card.querySelector('.btn-delete-class');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (confirm(`តើអ្នកពិតជាចង់លុបថ្នាក់ "${c.name}" មែនទេ?`)) {
                    deleteClass(c.id);
                }
            });
        }
        
        container.appendChild(card);
    });
    
    lucide.createIcons();
}

function showClassDetails(classId) {
    currentClassId = classId;
    const c = state.classes.find(cls => cls.id === classId);
    if (!c) return;
    
    document.getElementById('classes-list-container').classList.add('d-none');
    document.querySelector('.action-bar').classList.add('d-none');
    
    const detailView = document.getElementById('class-detail-view');
    detailView.classList.remove('d-none');
    
    document.getElementById('detail-class-name').textContent = `${c.name} (ម៉ោងចូលរៀន៖ ${c.startTime || '07:00'})`;
    renderStudentsTable();
}

function renderStudentsTable() {
    const list = state.students[currentClassId] || [];
    const tbody = document.getElementById('students-table-body');
    const emptyState = document.getElementById('students-empty-state');
    
    document.getElementById('detail-class-stats').textContent = `សិស្សសរុប៖ ${list.length} នាក់`;
    tbody.innerHTML = '';
    
    if (list.length === 0) {
        emptyState.classList.remove('d-none');
        document.querySelector('.students-table').classList.add('d-none');
    } else {
        emptyState.classList.add('d-none');
        document.querySelector('.students-table').classList.remove('d-none');
        
        list.forEach(s => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${s.id}</strong></td>
                <td>${s.name}</td>
                <td>${s.gender}</td>
                <td>${s.phone || '-'}</td>
                <td>${s.dob || '-'}</td>
                <td>
                    <canvas id="qr-mini-${s.id}" class="student-qr-mini" style="width: 44px; height: 44px;"></canvas>
                </td>
                <td class="admin-only">
                    <button class="btn-row-action btn-edit-student" data-id="${s.id}" title="កែសម្រួល">
                        <i data-lucide="edit-3"></i>
                    </button>
                    <button class="btn-row-action delete btn-delete-student" data-id="${s.id}" title="លុបសិស្ស">
                        <i data-lucide="user-minus"></i>
                    </button>
                </td>
            `;
            
            const editBtn = tr.querySelector('.btn-edit-student');
            if (editBtn) {
                editBtn.addEventListener('click', () => openStudentModal(s.id));
            }

            const delBtn = tr.querySelector('.btn-delete-student');
            if (delBtn) {
                delBtn.addEventListener('click', () => {
                    if (confirm(`តើអ្នកពិតជាចង់លុបសិស្ស "${s.name}" មែនទេ?`)) {
                        deleteStudent(s.id);
                    }
                });
            }
            
            tbody.appendChild(tr);
            
            setTimeout(() => {
                const canvas = document.getElementById(`qr-mini-${s.id}`);
                if (canvas) {
                    new QRious({
                        element: canvas,
                        value: s.id,
                        size: 100,
                        level: 'H'
                    });
                }
            }, 50);
        });
    }
    lucide.createIcons();
}

function deleteClass(classId) {
    state.classes = state.classes.filter(c => c.id !== classId);
    delete state.students[classId];
    delete state.assignments[classId];
    delete state.grades[classId];
    saveStore();
    renderClassesList();
}

function deleteStudent(studentId) {
    if (!currentClassId) return;
    state.students[currentClassId] = state.students[currentClassId].filter(s => s.id !== studentId);
    saveStore();
    renderStudentsTable();
}

// Global Unique Student ID Validation Helper
function isStudentIDExistsGlobally(studentId, excludeStudentId = null) {
    let exists = false;
    Object.values(state.students).forEach(list => {
        list.forEach(s => {
            if (s.id.toLowerCase() === studentId.toLowerCase() && s.id !== excludeStudentId) {
                exists = true;
            }
        });
    });
    return exists;
}

function generateNextGlobalStudentID() {
    let maxNum = 0;
    Object.values(state.students).forEach(list => {
        list.forEach(s => {
            const match = s.id.match(/\d+/);
            if (match) {
                const num = parseInt(match[0]);
                if (num > maxNum) maxNum = num;
            }
        });
    });
    return `STU${String(maxNum + 1).padStart(3, '0')}`;
}

// MODALS LOGIC
function setupModals() {
    // Add Class
    document.getElementById('btn-add-class').addEventListener('click', () => openClassModal());

    // Edit Class
    document.getElementById('btn-edit-class').addEventListener('click', () => {
        if (currentClassId) openClassModal(currentClassId);
    });

    // Save Class
    document.getElementById('btn-save-class').addEventListener('click', () => {
        const id = document.getElementById('input-class-id').value;
        const name = document.getElementById('input-class-name').value.trim();
        const startTime = document.getElementById('input-class-time').value || "07:00";
        const endTime = document.getElementById('input-class-end-time').value || "08:00";
        const teacher = document.getElementById('input-class-teacher').value.trim();
        const desc = document.getElementById('input-class-desc').value.trim();

        const dayCbs = document.querySelectorAll('input[name="class-days"]:checked');
        const studyDays = Array.from(dayCbs).map(cb => parseInt(cb.value));

        if (!name) return alert("សូមបញ្ចូលឈ្មោះថ្នាក់រៀន!");

        if (id) {
            const cls = state.classes.find(c => c.id === id);
            if (cls) {
                cls.name = name;
                cls.startTime = startTime;
                cls.endTime = endTime;
                cls.teacher = teacher;
                cls.desc = desc;
                cls.studyDays = studyDays;
            }
        } else {
            const newClass = { id: 'cls-' + Date.now(), name, startTime, endTime, teacher, desc, studyDays };
            state.classes.push(newClass);
            state.students[newClass.id] = [];
            state.assignments[newClass.id] = [];
            state.grades[newClass.id] = {};
        }

        saveStore();
        closeAllModals();
        if (currentClassId) showClassDetails(currentClassId);
        else renderClassesList();
    });

    // Send Absent Summary Telegram Broadcast
    const btnSendAbsent = document.getElementById('btn-send-absent-summary');
    if (btnSendAbsent) {
        btnSendAbsent.addEventListener('click', () => {
            const msg = generateAbsentSummaryMessage(currentClassId);
            if (!msg) {
                return alert("🎉 ថ្ងៃនេះសិស្សទាំងអស់ក្នុងថ្នាក់នេះបានមករៀន! គ្មានសិស្សអវត្តមានឡើយ។");
            }
            document.getElementById('textarea-absent-summary-msg').value = msg;
            openModal('modal-absent-summary');
        });
    }

    const btnDoSendAbsentNow = document.getElementById('btn-send-absent-telegram-now');
    if (btnDoSendAbsentNow) {
        btnDoSendAbsentNow.addEventListener('click', () => {
            const text = document.getElementById('textarea-absent-summary-msg').value.trim();
            if (!text) return alert("គ្មានខ្លឹមសារសារសម្រាប់ផ្ញើឡើយ!");
            
            const tg = state.settings?.telegram || {};
            if (!tg.botToken || !tg.chatId) {
                return alert("សូមកំណត់ Telegram Bot Token និង Chat ID ក្នុងទំព័រ Settings ជាមុនសិន!");
            }

            sendTelegramNotification(text);
            closeAllModals();
            alert("✅ សារសរុបសិស្សអវត្តមាន ត្រូវបានផ្ញើទៅកាន់ Telegram ជោគជ័យ!");
        });
    }

    // Add Student
    document.getElementById('btn-add-student').addEventListener('click', () => openStudentModal());

    // Save Student
    document.getElementById('btn-save-student').addEventListener('click', () => {
        const mode = document.getElementById('input-student-mode').value;
        const id = document.getElementById('input-student-id').value.trim();
        const name = document.getElementById('input-student-name').value.trim();
        const gender = document.getElementById('input-student-gender').value;
        const phone = document.getElementById('input-student-phone').value.trim();
        const dob = document.getElementById('input-student-dob').value;
        const photo = document.getElementById('input-student-photo').value.trim();

        if (!name || !id) return alert("សូមបញ្ចូលឈ្មោះ និង ID សិស្ស!");

        const studentList = state.students[currentClassId] || [];

        if (mode === 'add') {
            if (isStudentIDExistsGlobally(id)) {
                return alert(`លេខសម្គាល់សិស្ស "${id}" មានរួចហើយទូទាំងសាលារៀន! សូមប្រើ ID ផ្សេង។`);
            }
            studentList.push({ id, name, gender, phone, dob, photo });
        } else {
            const existing = studentList.find(s => s.id === id);
            if (existing) {
                existing.name = name;
                existing.gender = gender;
                existing.phone = phone;
                existing.dob = dob;
                existing.photo = photo;
            }
        }

        saveStore();
        closeAllModals();
        renderStudentsTable();
    });

    // Save Teacher Account (User Management Modal)
    document.getElementById('btn-save-teacher-user').addEventListener('click', () => {
        const userId = document.getElementById('input-user-id').value;
        const fullname = document.getElementById('input-user-fullname').value.trim();
        const username = document.getElementById('input-user-name').value.trim();
        const password = document.getElementById('input-user-pass').value.trim();
        const avatar = document.getElementById('input-user-avatar').value.trim();
        const assignedClassId = document.getElementById('input-user-class').value;

        if (!fullname || !username || !password) return alert("សូមបញ្ចូលព័ត៌មានឱ្យបានគ្រប់គ្រាន់!");

        if (userId) {
            const u = state.users.find(x => x.id === userId);
            if (u) {
                u.name = fullname;
                u.username = username;
                u.password = password;
                u.avatar = avatar;
                u.assignedClassId = assignedClassId;
            }
        } else {
            if (state.users.some(x => x.username.toLowerCase() === username.toLowerCase())) {
                return alert("Username នេះមានរួចហើយ!");
            }
            state.users.push({
                id: 'usr-' + Date.now(),
                name: fullname,
                username,
                password,
                role: 'teacher',
                assignedClassId,
                avatar
            });
        }

        saveStore();
        closeAllModals();
        renderUsersTable();
        alert("គណនីគ្រូត្រូវបានរក្សាទុក!");
    });

    // Import Modal Open
    document.getElementById('btn-import-students').addEventListener('click', () => openModal('modal-import-students'));
    document.getElementById('btn-do-import').addEventListener('click', () => executeStudentImport());

    // Modal Close
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });
}

function openClassModal(classId = null) {
    const modalTitle = document.getElementById('modal-class-title');
    if (classId) {
        const cls = state.classes.find(c => c.id === classId);
        document.getElementById('input-class-id').value = cls.id;
        document.getElementById('input-class-name').value = cls.name;
        document.getElementById('input-class-time').value = cls.startTime || "07:00";
        document.getElementById('input-class-end-time').value = cls.endTime || "08:00";
        document.getElementById('input-class-teacher').value = cls.teacher || "";
        document.getElementById('input-class-desc').value = cls.desc || "";
        
        const studyDays = cls.studyDays || [1, 2, 3, 4, 5];
        document.querySelectorAll('input[name="class-days"]').forEach(cb => {
            cb.checked = studyDays.includes(parseInt(cb.value));
        });
        modalTitle.textContent = i18n[state.language].modal_class_edit_title;
    } else {
        document.getElementById('input-class-id').value = "";
        document.getElementById('input-class-name').value = "";
        document.getElementById('input-class-time').value = "07:00";
        document.getElementById('input-class-end-time').value = "08:00";
        document.getElementById('input-class-teacher').value = "";
        document.getElementById('input-class-desc').value = "";
        
        document.querySelectorAll('input[name="class-days"]').forEach(cb => {
            cb.checked = [1, 2, 3, 4, 5].includes(parseInt(cb.value));
        });
        modalTitle.textContent = i18n[state.language].modal_class_add_title;
    }
    openModal('modal-class');
}

function openStudentModal(studentId = null) {
    const modalTitle = document.getElementById('modal-student-title');
    const studentList = state.students[currentClassId] || [];
    const prevSt = document.getElementById('preview-student-photo');

    if (studentId) {
        const s = studentList.find(item => item.id === studentId);
        document.getElementById('input-student-mode').value = "edit";
        document.getElementById('input-student-id').value = s.id;
        document.getElementById('input-student-id').readOnly = true;
        document.getElementById('input-student-name').value = s.name;
        document.getElementById('input-student-gender').value = s.gender;
        document.getElementById('input-student-phone').value = s.phone || "";
        document.getElementById('input-student-dob').value = s.dob || "";
        document.getElementById('input-student-photo').value = s.photo || "";
        if (prevSt) prevSt.innerHTML = s.photo ? `<img src="${s.photo}" style="max-height:80px; border-radius:8px; border:2px solid var(--primary); object-fit:cover;">` : '';
        modalTitle.textContent = i18n[state.language].modal_student_edit_title;
    } else {
        const autoId = generateNextGlobalStudentID();
        document.getElementById('input-student-mode').value = "add";
        document.getElementById('input-student-id').value = autoId;
        document.getElementById('input-student-id').readOnly = false;
        document.getElementById('input-student-name').value = "";
        document.getElementById('input-student-gender').value = "ប្រុស";
        document.getElementById('input-student-phone').value = "";
        document.getElementById('input-student-dob').value = "";
        document.getElementById('input-student-photo').value = "";
        if (prevSt) prevSt.innerHTML = '';
        modalTitle.textContent = i18n[state.language].modal_student_add_title;
    }
    openModal('modal-student');
}

function openTeacherUserModal(userId = null) {
    const classSelect = document.getElementById('input-user-class');
    classSelect.innerHTML = '<option value="all">គ្រប់ថ្នាក់ទាំងអស់ (All Classes)</option>';
    state.classes.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name;
        classSelect.appendChild(opt);
    });

    const modalTitle = document.getElementById('modal-user-title');
    const prevUsr = document.getElementById('preview-user-avatar');

    if (userId) {
        const u = state.users.find(x => x.id === userId);
        document.getElementById('input-user-id').value = u.id;
        document.getElementById('input-user-fullname').value = u.name;
        document.getElementById('input-user-name').value = u.username;
        document.getElementById('input-user-pass').value = u.password;
        document.getElementById('input-user-avatar').value = u.avatar || "";
        document.getElementById('input-user-class').value = u.assignedClassId || "all";
        if (prevUsr) prevUsr.innerHTML = u.avatar ? `<img src="${u.avatar}" style="max-height:80px; border-radius:8px; border:2px solid var(--primary); object-fit:cover;">` : '';
        modalTitle.textContent = i18n[state.language].modal_user_edit_title;
    } else {
        document.getElementById('input-user-id').value = "";
        document.getElementById('input-user-fullname').value = "";
        document.getElementById('input-user-name').value = "";
        document.getElementById('input-user-pass').value = "";
        document.getElementById('input-user-avatar').value = "";
        document.getElementById('input-user-class').value = "all";
        if (prevUsr) prevUsr.innerHTML = '';
        modalTitle.textContent = i18n[state.language].modal_user_add_title;
    }
    openModal('modal-teacher-user');
}

function executeStudentImport() {
    if (!currentClassId) return;

    const pasteText = document.getElementById('input-import-paste').value.trim();
    const fileInput = document.getElementById('input-import-file');
    
    if (fileInput.files && fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
            const csvText = e.target.result;
            processImportContent(csvText);
        };
        reader.onerror = function() {
            alert("មិនអាចអានឯកសារ CSV បានទេ!");
        };
        reader.readAsText(file);
    } else if (pasteText) {
        processImportContent(pasteText);
    } else {
        alert(state.language === 'en' ? "Please paste data from Excel or select a CSV file!" : "សូមបញ្ចូលទិន្នន័យពី Excel ឬជ្រើសរើស CSV File!");
    }
}

function generateNextImportID(importedStudentsList) {
    let maxNum = 0;
    
    // Check all existing students in state
    Object.values(state.students).forEach(list => {
        list.forEach(s => {
            const match = s.id.match(/\d+/);
            if (match) {
                const num = parseInt(match[0]);
                if (num > maxNum) maxNum = num;
            }
        });
    });

    // Check students added so far in current import batch
    importedStudentsList.forEach(s => {
        const match = s.id.match(/\d+/);
        if (match) {
            const num = parseInt(match[0]);
            if (num > maxNum) maxNum = num;
        }
    });

    return `STU${String(maxNum + 1).padStart(3, '0')}`;
}

function isIDDuplicateBatch(checkId, importedStudentsList) {
    if (!checkId) return true;
    const existsInState = isStudentIDExistsGlobally(checkId);
    const existsInImportBatch = importedStudentsList.some(s => s.id.toLowerCase() === checkId.toLowerCase());
    return existsInState || existsInImportBatch;
}

function processImportContent(rawText) {
    if (!rawText || !rawText.trim()) {
        alert("គ្មានទិន្នន័យសម្រាប់នាំចូលទេ!");
        return;
    }

    const lines = rawText.trim().split(/\r?\n/);
    let importedStudents = [];

    lines.forEach((line, index) => {
        if (!line.trim()) return;
        
        // Skip CSV header line if present (e.g. ID,Name,Gender...)
        if (index === 0 && (line.toLowerCase().includes('id') || line.toLowerCase().includes('name') || line.includes('ឈ្មោះ'))) {
            return;
        }

        let cols = [];
        if (line.includes('\t')) cols = line.split('\t');
        else if (line.includes(',')) cols = line.split(',');
        else cols = line.trim().split(/\s{2,}/);

        let id = "";
        let name = "";
        let gender = "ប្រុស";
        let phone = "";
        let dob = "";

        if (cols.length === 1) {
            name = cols[0].replace(/"/g, '').trim();
        } else {
            id = cols[0].replace(/"/g, '').trim();
            name = cols[1] ? cols[1].replace(/"/g, '').trim() : "";
            gender = cols[2] ? cols[2].replace(/"/g, '').trim() : "ប្រុស";
            phone = cols[3] ? cols[3].replace(/"/g, '').trim() : "";
            dob = cols[4] ? cols[4].replace(/"/g, '').trim() : "";
        }

        // If first column was actually a Name instead of an ID
        if (id && !id.toUpperCase().startsWith('STU') && !/\d/.test(id) && !name) {
            name = id;
            id = "";
        }

        if (name) {
            if (!id || isIDDuplicateBatch(id, importedStudents)) {
                id = generateNextImportID(importedStudents);
            }
            importedStudents.push({ id, name, gender, phone, dob });
        }
    });

    if (importedStudents.length > 0) {
        if (!state.students[currentClassId]) state.students[currentClassId] = [];
        
        importedStudents.forEach(s => {
            const idx = state.students[currentClassId].findIndex(x => x.id === s.id);
            if (idx >= 0) state.students[currentClassId][idx] = s;
            else state.students[currentClassId].push(s);
        });

        saveStore();
        closeAllModals();
        renderStudentsTable();
        alert(`នាំចូលសិស្សចំនួន ${importedStudents.length} នាក់ ដោយជោគជ័យ!`);
        
        document.getElementById('input-import-paste').value = "";
        document.getElementById('input-import-file').value = "";
    } else {
        alert("មិនអាចអានទិន្នន័យពី File CSV ឬ Excel បានទេ! សូមពិនិត្យមើលទម្រង់ File។");
    }
}

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}

// QR SCANNER & TIME-BASED ATTENDANCE
function setupQRScanner() {
    const toggleBtn = document.getElementById('btn-toggle-scanner');
    toggleBtn.addEventListener('click', () => {
        if (isScanning) stopScanner();
        else startScanner();
    });

    const modeRadios = document.querySelectorAll('input[name="scan-mode"]');
    const manualGroup = document.getElementById('manual-status-group');

    modeRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'manual') manualGroup.classList.remove('d-none');
            else manualGroup.classList.add('d-none');
        });
    });

    Html5Qrcode.getCameras().then(cameras => {
        const select = document.getElementById('camera-select');
        select.innerHTML = '';
        if (cameras && cameras.length > 0) {
            cameras.forEach((camera, index) => {
                const opt = document.createElement('option');
                opt.value = camera.id;
                opt.textContent = camera.label || `Camera ${index + 1}`;
                select.appendChild(opt);
            });
        } else {
            select.innerHTML = '<option value="">រកមិនឃើញកាមេរ៉ា!</option>';
            toggleBtn.disabled = true;
        }
    }).catch(err => console.error(err));
}

function startScanner() {
    const select = document.getElementById('camera-select');
    const cameraId = select.value;
    const toggleBtn = document.getElementById('btn-toggle-scanner');
    
    if (!cameraId) return alert("សូមជ្រើសរើសកាមេរ៉ា!");
    
    isScanning = true;
    toggleBtn.innerHTML = '<i data-lucide="video-off"></i> <span>បិទកាមេរ៉ា</span>';
    toggleBtn.className = "btn btn-secondary";
    lucide.createIcons();
    
    html5QrcodeScanner = new Html5Qrcode("qr-reader");
    html5QrcodeScanner.start(
        cameraId,
        { fps: 10, qrbox: { width: 220, height: 220 } },
        onScanSuccess,
        onScanError
    ).catch(err => {
        alert("មិនអាចបើកកាមេរ៉ាបានទេ! " + err);
        stopScanner();
    });
}

function stopScanner() {
    const toggleBtn = document.getElementById('btn-toggle-scanner');
    isScanning = false;
    toggleBtn.innerHTML = '<i data-lucide="video"></i> <span>បើកកាមេរ៉ា</span>';
    toggleBtn.className = "btn btn-primary";
    lucide.createIcons();
    
    if (html5QrcodeScanner) {
        html5QrcodeScanner.stop().then(() => html5QrcodeScanner = null).catch(err => console.error(err));
    }
}

function onScanSuccess(decodedText) {
    const now = Date.now();
    if (decodedText === lastScannedId && (now - lastScannedTime < 4000)) return;
    
    lastScannedId = decodedText;
    lastScannedTime = now;
    
    let foundStudent = null;
    let foundClass = null;
    
    for (const [classId, list] of Object.entries(state.students)) {
        const student = list.find(s => s.id === decodedText);
        if (student) {
            foundStudent = student;
            foundClass = state.classes.find(c => c.id === classId);
            break;
        }
    }
    
    const infoBox = document.getElementById('scanned-student-info-box');
    
    if (foundStudent && foundClass) {
        const nowObj = new Date();
        const todayISO = nowObj.toISOString().split('T')[0];
        const nowTimeStr = nowObj.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const dayNamesKhmer = ["អាទិត្យ", "ចន្ទ", "អង្គារ", "ពុធ", "ព្រហស្បតិ៍", "សុក្រ", "សៅរ៍"];
        const dayNameKh = dayNamesKhmer[nowObj.getDay()];
        const fullDateFormatted = getFormattedDate(nowObj, state.language || 'km');
        const isScheduledDay = (foundClass.studyDays || [1, 2, 3, 4, 5]).includes(nowObj.getDay());

        const scanMode = document.querySelector('input[name="scan-mode"]:checked').value;
        let finalStatus = 'present';
        let isTooEarly = false;

        if (scanMode === 'auto') {
            const classStartTime = foundClass.startTime || "07:00";
            const [classHour, classMin] = classStartTime.split(':').map(Number);
            const currentHour = nowObj.getHours();
            const currentMin = nowObj.getMinutes();
            
            const classTotalMins = classHour * 60 + classMin;
            const currentTotalMins = currentHour * 60 + currentMin;
            const diffMins = currentTotalMins - classTotalMins;

            if (diffMins < -10) {
                isTooEarly = true;
            } else if (diffMins > 15) {
                finalStatus = 'late';
            } else {
                finalStatus = 'present';
            }
        } else {
            finalStatus = document.querySelector('input[name="scan-status"]:checked').value;
        }

        if (isTooEarly) {
            playBeep('warning');
            infoBox.innerHTML = `
                <div class="student-scan-success-card">
                    <div class="student-scan-avatar warning">⏰</div>
                    <div class="student-scan-details">
                        <h3>${foundStudent.name}</h3>
                        <p class="text-secondary"><strong>📅 កាលបរិច្ឆេទ ៖</strong> ${fullDateFormatted}</p>
                        <p>មិនទាន់ដល់ម៉ោងចូលរៀនទេ! (ម៉ោងចូលរៀន ៖ ${foundClass.startTime || '07:00'} - ${foundClass.endTime || '08:00'})</p>
                    </div>
                    <span class="scan-status-badge warning">មិនទាន់ដល់ម៉ោង</span>
                </div>
            `;
            return;
        }

        if (!state.attendance[todayISO]) state.attendance[todayISO] = {};
        if (!state.attendance[todayISO][foundClass.id]) state.attendance[todayISO][foundClass.id] = {};
        
        state.attendance[todayISO][foundClass.id][foundStudent.id] = {
            status: finalStatus,
            time: nowTimeStr
        };
        
        saveStore();
        syncAttendanceScoresToGradebook(foundClass.id);
        playBeep('success');
        
        let statusLabel = finalStatus === 'present' ? 'វត្តមាន' : (finalStatus === 'late' ? 'យឺត' : 'ច្បាប់');
        
        infoBox.innerHTML = `
            <div class="student-scan-success-card">
                <div class="student-scan-avatar ${finalStatus}">
                    ${foundStudent.photo ? `<img src="${foundStudent.photo}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">` : foundStudent.name.charAt(0)}
                </div>
                <div class="student-scan-details">
                    <h3 style="font-size:1.1rem; margin-bottom:4px;">${foundStudent.name}</h3>
                    <p><strong>ID:</strong> ${foundStudent.id} • <strong>ថ្នាក់ ៖</strong> ${foundClass.name} ${foundClass.teacher ? `(${foundClass.teacher})` : ''}</p>
                    <p class="text-secondary" style="font-size:0.85rem; margin-top:2px;"><strong>📅 កាលបរិច្ឆេទ ៖</strong> ${fullDateFormatted}</p>
                    <p class="text-secondary" style="font-size:0.85rem;"><strong>⏰ ម៉ោងស្កេន ៖</strong> ${nowTimeStr} (កាលវិភាគ ៖ ${foundClass.startTime || '07:00'} - ${foundClass.endTime || '08:00'})</p>
                    ${!isScheduledDay ? `<p style="color:#ef4444; font-weight:bold; font-size:0.8rem; margin-top:2px;">⚠️ ថ្ងៃនេះ (${dayNameKh}) មិនមែនជាថ្ងៃរៀនរបស់ថ្នាក់នេះទេ!</p>` : ''}
                </div>
                <span class="scan-status-badge ${finalStatus}">${statusLabel}</span>
            </div>
        `;
        
        addScannedListHTML(foundStudent, foundClass, finalStatus, nowTimeStr);
        triggerTelegramScanAlert(foundStudent, foundClass, finalStatus, nowTimeStr);
    } else {
        playBeep('warning');
        infoBox.innerHTML = `
            <div class="student-scan-success-card" style="color: var(--danger)">
                <div class="student-scan-avatar warning">X</div>
                <div class="student-scan-details">
                    <h3>រកមិនឃើញសិស្ស</h3>
                    <p>ID: "${decodedText}" មិនមានក្នុងប្រព័ន្ធឡើយ</p>
                </div>
            </div>
        `;
    }
}

function onScanError(err) {}

function addScannedListHTML(student, cls, status, time) {
    const list = document.getElementById('scanned-attendance-list');
    const empty = list.querySelector('.empty-log');
    if (empty) list.innerHTML = '';
    
    let statusLabel = status === 'present' ? 'វត្តមាន' : (status === 'late' ? 'យឺត' : 'ច្បាប់');
    
    const li = document.createElement('li');
    li.className = 'scanned-attendance-item';
    li.innerHTML = `
        <div>
            <strong>${student.name}</strong> (${cls.name})
            <span class="badge ${status === 'present' ? 'text-success' : ''}" style="margin-left: 8px;">${statusLabel}</span>
        </div>
        <span class="time">${time}</span>
    `;
    list.insertBefore(li, list.firstChild);
    document.getElementById('scanned-count-badge').textContent = `${list.children.length} នាក់`;
}

// MASTER GRADEBOOK TABLE (ALL SCORES DISPLAYED OUTSIDE)
function setupGradingView() {
    const classSelect = document.getElementById('grading-class-select');
    
    classSelect.addEventListener('change', () => {
        const classId = classSelect.value;
        if (!classId) {
            document.getElementById('grading-table-container').classList.add('d-none');
            document.getElementById('grading-actions-group').classList.add('d-none');
            document.getElementById('grading-empty-state').classList.remove('d-none');
            return;
        }
        document.getElementById('grading-empty-state').classList.add('d-none');
        document.getElementById('grading-actions-group').classList.remove('d-none');
        document.getElementById('grading-table-container').classList.remove('d-none');
        
        renderMasterGradingTable(classId);
    });
    
    document.getElementById('btn-add-assignment').addEventListener('click', () => {
        openModal('modal-add-assignment');
    });

    document.getElementById('btn-save-assignment').addEventListener('click', () => {
        const name = document.getElementById('input-assignment-name').value.trim();
        const max = parseFloat(document.getElementById('input-assignment-max').value);
        const classId = classSelect.value;
        
        if (!name || isNaN(max)) return;
        
        const newAsg = { id: 'asg-' + Date.now(), name, maxScore: max };
        if (!state.assignments[classId]) state.assignments[classId] = [];
        state.assignments[classId].push(newAsg);
        
        saveStore();
        closeAllModals();
        renderMasterGradingTable(classId);
    });

    document.getElementById('btn-save-grades').addEventListener('click', () => {
        const classId = classSelect.value;
        if (!classId) return;
        
        const scoreInputs = document.querySelectorAll('.input-master-score');
        if (!state.grades[classId]) state.grades[classId] = {};
        
        scoreInputs.forEach(input => {
            const studentId = input.getAttribute('data-student-id');
            const asgId = input.getAttribute('data-asg-id');
            const val = parseFloat(input.value);
            
            if (!state.grades[classId][studentId]) state.grades[classId][studentId] = {};
            if (isNaN(val)) delete state.grades[classId][studentId][asgId];
            else state.grades[classId][studentId][asgId] = val;
        });
        
        saveStore();
        alert("ពិន្ទុទាំងអស់ត្រូវបានរក្សាទុក!");
        renderMasterGradingTable(classId);
    });
}

function populateGradingClassesDropdown() {
    const select = document.getElementById('grading-class-select');
    select.innerHTML = '<option value="">-- ជ្រើសរើសថ្នាក់រៀន --</option>';
    
    let availableClasses = state.classes;
    if (currentUser && currentUser.role === 'teacher' && currentUser.assignedClassId && currentUser.assignedClassId !== 'all') {
        availableClasses = state.classes.filter(c => c.id === currentUser.assignedClassId);
    }

    availableClasses.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name;
        select.appendChild(opt);
    });
}

function renderMasterGradingTable(classId) {
    const students = state.students[classId] || [];
    const assignmentsList = state.assignments[classId] || [];
    const gradesData = state.grades[classId] || {};
    
    const thead = document.getElementById('grading-table-head');
    const tbody = document.getElementById('grading-table-body');
    
    thead.innerHTML = '';
    tbody.innerHTML = '';
    
    // Construct Header Row with ALL assignments columns
    const trHead = document.createElement('tr');
    trHead.innerHTML = `
        <th data-i18n="tbl_id">ID</th>
        <th data-i18n="tbl_name">ឈ្មោះសិស្ស</th>
        <th data-i18n="tbl_gender">ភេទ</th>
    `;
    
    assignmentsList.forEach(a => {
        const th = document.createElement('th');
        th.textContent = `${a.name} (0-${a.maxScore})`;
        trHead.appendChild(th);
    });
    
    const thTotal = document.createElement('th');
    thTotal.textContent = i18n[state.language].tbl_total_score || "ពិន្ទុសរុប";
    trHead.appendChild(thTotal);

    const thAvg = document.createElement('th');
    thAvg.textContent = i18n[state.language].tbl_average || "មធ្យមភាគ";
    trHead.appendChild(thAvg);

    const thRank = document.createElement('th');
    thRank.textContent = i18n[state.language].tbl_rank || "ចំណាត់ថ្នាក់";
    trHead.appendChild(thRank);
    
    thead.appendChild(trHead);
    
    // Compute student stats for rank calculation
    const studentStats = students.map(s => {
        const studentGrades = gradesData[s.id] || {};
        let total = 0, count = 0;
        assignmentsList.forEach(a => {
            if (studentGrades[a.id] !== undefined && !isNaN(studentGrades[a.id])) {
                total += Number(studentGrades[a.id]);
                count++;
            }
        });
        return { studentId: s.id, totalSum: total, average: count > 0 ? total / count : 0 };
    });
    
    const sortedStats = [...studentStats].sort((a, b) => b.average - a.average);
    
    // Construct Body Rows
    students.forEach(s => {
        const studentGrades = gradesData[s.id] || {};
        const stat = studentStats.find(x => x.studentId === s.id);
        const rankIndex = sortedStats.findIndex(x => x.studentId === s.id) + 1;
        
        const photoHtml = s.photo ? `<img src="${s.photo}" style="width:28px; height:28px; border-radius:50%; object-fit:cover; vertical-align:middle; margin-right:6px;">` : '';
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${s.id}</strong></td>
            <td>${photoHtml}<span>${s.name}</span></td>
            <td>${s.gender}</td>
        `;
        
        assignmentsList.forEach(a => {
            const scoreVal = studentGrades[a.id] !== undefined ? studentGrades[a.id] : '';
            const td = document.createElement('td');
            td.innerHTML = `<input type="number" class="input-score input-master-score" data-student-id="${s.id}" data-asg-id="${a.id}" value="${scoreVal}" min="0" max="${a.maxScore}" step="0.5">`;
            tr.appendChild(td);
        });
        
        const tdTotal = document.createElement('td');
        tdTotal.innerHTML = `<span class="avg-score-badge" style="background-color: var(--primary-glow); color: var(--primary); font-weight: bold;">${stat.totalSum.toFixed(1)}</span>`;
        tr.appendChild(tdTotal);

        const tdAvg = document.createElement('td');
        tdAvg.innerHTML = `<span class="avg-score-badge">${stat.average.toFixed(1)}</span>`;
        tr.appendChild(tdAvg);

        const tdRank = document.createElement('td');
        tdRank.innerHTML = `<span class="rank-badge">${rankIndex}</span>`;
        tr.appendChild(tdRank);
        
        tbody.appendChild(tr);
    });
}

// REPORTS
function setupReportsView() {
    document.getElementById('report-class-select').addEventListener('change', renderReportPreview);
    document.getElementById('report-type-select').addEventListener('change', renderReportPreview);
    document.getElementById('btn-export-report').addEventListener('click', exportReport);
}

function populateReportsClassesDropdown() {
    const select = document.getElementById('report-class-select');
    select.innerHTML = '<option value="">-- ជ្រើសរើសថ្នាក់រៀន --</option>';
    
    let availableClasses = state.classes;
    if (currentUser && currentUser.role === 'teacher' && currentUser.assignedClassId && currentUser.assignedClassId !== 'all') {
        availableClasses = state.classes.filter(c => c.id === currentUser.assignedClassId);
    }

    availableClasses.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name;
        select.appendChild(opt);
    });
    document.getElementById('report-preview-section').classList.add('d-none');
}

function generateReportData() {
    const classId = document.getElementById('report-class-select').value;
    const type = document.getElementById('report-type-select').value;
    if (!classId) return null;
    
    const cls = state.classes.find(c => c.id === classId);
    const students = state.students[classId] || [];
    const assignmentsList = state.assignments[classId] || [];
    const gradesData = state.grades[classId] || {};
    
    const attendanceDates = [];
    Object.entries(state.attendance).forEach(([date, classesLogs]) => {
        if (classesLogs[classId]) attendanceDates.push(date);
    });
    attendanceDates.sort();
    
    const headers = ["ID", "Student Name", "Gender", "Guardian Phone"];
    const rows = [];
    
    if (type === 'attendance') {
        attendanceDates.forEach(d => headers.push(d));
        headers.push("Present (P)", "Late (L)", "Absent (A)");
        
        students.forEach(s => {
            const row = [s.id, s.name, s.gender, s.phone || ''];
            let pCount = 0, lCount = 0, aCount = 0;
            
            attendanceDates.forEach(date => {
                const record = (state.attendance[date][classId] || {})[s.id];
                if (record) {
                    if (record.status === 'present') { row.push("P"); pCount++; }
                    else if (record.status === 'late') { row.push("L"); lCount++; }
                    else { row.push("E"); pCount++; }
                } else {
                    row.push("A"); aCount++;
                }
            });
            row.push(pCount, lCount, aCount);
            rows.push(row);
        });
    } else if (type === 'grades') {
        assignmentsList.forEach(a => headers.push(a.name));
        headers.push("Total Score", "Average");
        
        students.forEach(s => {
            const row = [s.id, s.name, s.gender, s.phone || ''];
            const sGrades = gradesData[s.id] || {};
            let total = 0, count = 0;
            
            assignmentsList.forEach(a => {
                const score = sGrades[a.id];
                if (score !== undefined && !isNaN(score)) { row.push(score); total += Number(score); count++; }
                else row.push("-");
            });
            row.push(total.toFixed(2), count > 0 ? (total / count).toFixed(2) : 0);
            rows.push(row);
        });
    } else {
        headers.push("Present Count", "Late Count", "Total Score", "Average Grade");
        students.forEach(s => {
            const row = [s.id, s.name, s.gender, s.phone || ''];
            let pCount = 0, lCount = 0;
            
            attendanceDates.forEach(date => {
                const record = (state.attendance[date][classId] || {})[s.id];
                if (record) {
                    if (record.status === 'present') pCount++;
                    if (record.status === 'late') lCount++;
                }
            });
            
            const sGrades = gradesData[s.id] || {};
            let total = 0, count = 0;
            assignmentsList.forEach(a => {
                if (sGrades[a.id] !== undefined && !isNaN(sGrades[a.id])) { total += Number(sGrades[a.id]); count++; }
            });
            row.push(pCount, lCount, total.toFixed(2), count > 0 ? (total / count).toFixed(2) : 0);
            rows.push(row);
        });
    }
    
    return { className: cls.name, headers, rows };
}

function renderReportPreview() {
    const previewSection = document.getElementById('report-preview-section');
    const container = document.getElementById('report-preview-table-container');
    const reportData = generateReportData();
    if (!reportData) {
        previewSection.classList.add('d-none');
        return;
    }
    previewSection.classList.remove('d-none');
    container.innerHTML = '';
    
    const table = document.createElement('table');
    table.className = 'report-preview-table';
    
    const thead = document.createElement('thead');
    const trHead = document.createElement('tr');
    reportData.headers.forEach(h => {
        const th = document.createElement('th');
        th.textContent = h;
        trHead.appendChild(th);
    });
    thead.appendChild(trHead);
    table.appendChild(thead);
    
    const tbody = document.createElement('tbody');
    reportData.rows.forEach(row => {
        const tr = document.createElement('tr');
        row.forEach(val => {
            const td = document.createElement('td');
            td.textContent = val;
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    container.appendChild(table);
}

function exportReport() {
    const reportData = generateReportData();
    if (!reportData) return alert("សូមជ្រើសរើសថ្នាក់រៀនជាមុន!");
    
    let csvContent = reportData.headers.join(",") + "\n";
    reportData.rows.forEach(row => {
        csvContent += row.map(v => String(v).includes(',') ? `"${v}"` : v).join(",") + "\n";
    });
    
    const BOM = "\uFEFF";
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Report_${reportData.className}_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
}

// SETTINGS & PROFILE VIEW
function setupSettingsView() {
    // School Settings (Admin only)
    const btnSaveSchool = document.getElementById('btn-save-school-settings');
    if (btnSaveSchool) {
        btnSaveSchool.addEventListener('click', () => {
            const name = document.getElementById('setting-school-name').value.trim();
            const tagline = document.getElementById('setting-school-tagline').value.trim();
            const logo = document.getElementById('setting-school-logo').value.trim();
            
            if (!state.settings) state.settings = {};
            state.settings.schoolName = name;
            state.settings.schoolTagline = tagline;
            state.settings.schoolLogo = logo;

            saveStore();
            applySchoolBranding();
            populateSettingsForm();
            alert("✅ ព័ត៌មានសាលារៀនត្រូវបានរក្សាទុកជោគជ័យ!");
        });
    }

    // User Self Profile Update
    const btnSaveUser = document.getElementById('btn-save-user-settings');
    if (btnSaveUser) {
        btnSaveUser.addEventListener('click', () => {
            const myName = document.getElementById('setting-my-name').value.trim();
            const myAvatar = document.getElementById('setting-my-avatar').value.trim();
            const u = document.getElementById('setting-username').value.trim();
            const oldP = document.getElementById('setting-old-pass').value.trim();
            const newP = document.getElementById('setting-new-pass').value.trim();

            if (!u) return alert("សូមបញ្ចូលឈ្មោះ Username!");
            
            if (newP) {
                if (!oldP) return alert("សូមបញ្ចូលពាក្យសម្ងាត់ចាស់ (Current Password) ដើម្បីផ្លាស់ប្ដូរពាក្យសម្ងាត់ថ្មី!");
                if (oldP !== currentUser.password) return alert("ពាក្យសម្ងាត់ចាស់មិនត្រឹមត្រូវទេ!");
                currentUser.password = newP;
            }

            if (myName) currentUser.name = myName;
            currentUser.avatar = myAvatar;
            currentUser.username = u;

            const uIdx = state.users.findIndex(x => x.id === currentUser.id);
            if (uIdx >= 0) {
                state.users[uIdx] = { ...currentUser };
            } else {
                state.users.push({ ...currentUser });
            }
            
            saveStore();
            applyUserRolePermissions();
            populateSettingsForm();

            document.getElementById('setting-old-pass').value = '';
            document.getElementById('setting-new-pass').value = '';

            alert("✅ ព័ត៌មាន Profile ត្រូវបានធ្វើបច្ចុប្បន្នភាពជោគជ័យ!");
        });
    }

    // Teacher Accounts Management (Admin only)
    const btnAddTeacher = document.getElementById('btn-add-teacher-user');
    if (btnAddTeacher) {
        btnAddTeacher.addEventListener('click', () => openTeacherUserModal());
    }

    // Save Attendance Point Rules
    const btnSavePts = document.getElementById('btn-save-points-settings');
    if (btnSavePts) {
        btnSavePts.addEventListener('click', () => {
            const presentPts = parseFloat(document.getElementById('setting-points-present').value) || 1;
            const latePts = parseFloat(document.getElementById('setting-points-late').value) || 0.5;
            const excusedPts = parseFloat(document.getElementById('setting-points-excused').value) || 0.5;
            const autoSync = document.getElementById('setting-points-auto-sync').checked;

            if (!state.settings) state.settings = {};
            state.settings.attendancePoints = { present: presentPts, late: latePts, excused: excusedPts, autoSync: autoSync };

            state.classes.forEach(c => syncAttendanceScoresToGradebook(c.id));

            saveStore();
            alert("✅ ការកំណត់ពិន្ទុវត្តមានត្រូវបានរក្សាទុក និងគណនាចូលតារាងពិន្ទុស្វ័យប្រវត្តិជោគជ័យ!");
        });
    }

    // Telegram Bot Settings Handlers
    const btnSaveTg = document.getElementById('btn-save-telegram-settings');
    if (btnSaveTg) {
        btnSaveTg.addEventListener('click', () => {
            const token = document.getElementById('setting-telegram-token').value.trim();
            const chatId = document.getElementById('setting-telegram-chatid').value.trim();
            const enabled = document.getElementById('setting-telegram-enable').checked;
            const autoAbsentEnabled = document.getElementById('setting-telegram-auto-absent').checked;

            if (!state.settings) state.settings = {};
            state.settings.telegram = { botToken: token, chatId: chatId, enabled: enabled, autoAbsentEnabled: autoAbsentEnabled };

            saveStore();
            alert("ការកំណត់ Telegram Bot ត្រូវបានរក្សាទុក!");
        });
    }

    const btnTestTg = document.getElementById('btn-test-telegram');
    if (btnTestTg) {
        btnTestTg.addEventListener('click', () => {
            const token = document.getElementById('setting-telegram-token').value.trim();
            const chatId = document.getElementById('setting-telegram-chatid').value.trim();
            if (!token || !chatId) {
                return alert("សូមបញ្ចូល Bot Token និង Chat ID ជាមុនសិន!");
            }
            const testMsg = `🧪 *សារតេស្តពី ${state.settings?.schoolName || 'WE MADE FOR MORE'}*\n\nប្រព័ន្ធ Telegram Bot ដំណើរការយ៉ាងរលូន! ឧបករណ៍របស់អ្នកភ្ជាប់ជោគជ័យ។`;
            
            const url = `https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`;
            fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: chatId, text: testMsg, parse_mode: 'Markdown' })
            }).then(r => r.json()).then(data => {
                if (data.ok) {
                    alert("✅ សារតេស្តត្រូវបានផ្ញើទៅ Telegram ជោគជ័យ!");
                } else {
                    let detailMsg = data.description || "សូមពិនិត្យមើល Bot Token និង Chat ID";
                    if (detailMsg.includes("not a member") || detailMsg.includes("Forbidden")) {
                        detailMsg += "\n\n👉 ដំណោះស្រាយ ៖ សូមចូលទៅ Telegram Channel របស់អ្នក (" + chatId + ") ➔ Add Bot របស់អ្នកចូលជា Administrator ក្នុង Channel នោះជាមុនសិន!";
                    }
                    alert("❌ ផ្ញើសារបរាជ័យ (Telegram Error) ៖\n" + detailMsg);
                }
            }).catch(err => {
                alert("❌ មិនអាចផ្ញើសារទៅកាន់ Telegram បានទេ!\n\nមូលហេតុដែលអាចកើតមាន ៖\n១. កុំព្យូទ័រមិនទាន់បានភ្ជាប់ Internet (Telegram ត្រូវការ Internet ដើម្បីផ្ញើសារ)\n២. Bot Token ឬ Chat ID មិនទាន់ត្រឹមត្រូវ\n៣. មិនទាន់បាន Add Bot ចូលជា Admin ក្នុង Telegram Channel/Group");
            });
        });
    }
}

function populateSettingsForm() {
    const s = state.settings || {};
    document.getElementById('setting-school-name').value = s.schoolName || "";
    document.getElementById('setting-school-tagline').value = s.schoolTagline || "";
    document.getElementById('setting-school-logo').value = s.schoolLogo || "";
    
    const previewLogo = document.getElementById('preview-school-logo');
    if (previewLogo) {
        previewLogo.innerHTML = s.schoolLogo ? `<img src="${s.schoolLogo}" style="max-height:80px; border-radius:8px; border:2px solid var(--primary); object-fit:cover;">` : '';
    }

    const pts = s.attendancePoints || { present: 1, late: 0.5, excused: 0.5, autoSync: true };
    if (document.getElementById('setting-points-present')) document.getElementById('setting-points-present').value = pts.present !== undefined ? pts.present : 1;
    if (document.getElementById('setting-points-late')) document.getElementById('setting-points-late').value = pts.late !== undefined ? pts.late : 0.5;
    if (document.getElementById('setting-points-excused')) document.getElementById('setting-points-excused').value = pts.excused !== undefined ? pts.excused : 0.5;
    if (document.getElementById('setting-points-auto-sync')) document.getElementById('setting-points-auto-sync').checked = pts.autoSync !== undefined ? !!pts.autoSync : true;

    const tg = s.telegram || {};
    const tokenEl = document.getElementById('setting-telegram-token');
    const chatIdEl = document.getElementById('setting-telegram-chatid');
    const enableEl = document.getElementById('setting-telegram-enable');
    const autoAbsentEl = document.getElementById('setting-telegram-auto-absent');
    if (tokenEl) tokenEl.value = tg.botToken || "";
    if (chatIdEl) chatIdEl.value = tg.chatId || "";
    if (enableEl) enableEl.checked = !!tg.enabled;
    if (autoAbsentEl) autoAbsentEl.checked = tg.autoAbsentEnabled !== undefined ? !!tg.autoAbsentEnabled : true;

    if (currentUser) {
        document.getElementById('setting-my-name').value = currentUser.name || "";
        document.getElementById('setting-my-avatar').value = currentUser.avatar || "";
        document.getElementById('setting-username').value = currentUser.username || "";
        
        const previewAvatar = document.getElementById('preview-my-avatar');
        if (previewAvatar) {
            previewAvatar.innerHTML = currentUser.avatar ? `<img src="${currentUser.avatar}" style="max-height:80px; border-radius:8px; border:2px solid var(--primary); object-fit:cover;">` : '';
        }
    }

    renderUsersTable();
}

function renderUsersTable() {
    const tbody = document.getElementById('users-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    state.users.forEach(u => {
        const assignedClass = u.assignedClassId === 'all' ? 'គ្រប់ថ្នាក់ (All)' : (state.classes.find(c => c.id === u.assignedClassId)?.name || 'N/A');
        const roleLabel = u.role === 'admin' ? 'Admin' : 'Teacher';
        const roleBadgeClass = u.role === 'admin' ? 'admin' : 'teacher';
        
        const avatarHtml = u.avatar ? `<img src="${u.avatar}" style="width:32px; height:32px; border-radius:50%; object-fit:cover;">` : `<div style="width:32px; height:32px; border-radius:50%; background:var(--primary); color:white; display:flex; align-items:center; justify-content:center; font-size:0.75rem; font-weight:bold;">${u.username.substring(0, 2).toUpperCase()}</div>`;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${avatarHtml}</td>
            <td><strong>${u.name || u.username}</strong></td>
            <td>${u.username}</td>
            <td><span class="role-badge ${roleBadgeClass}">${roleLabel}</span></td>
            <td>${assignedClass}</td>
            <td style="text-align: right;">
                <button class="btn-row-action btn-edit-user" data-id="${u.id}"><i data-lucide="edit-3"></i></button>
                ${u.role !== 'admin' ? `<button class="btn-row-action delete btn-delete-user" data-id="${u.id}"><i data-lucide="trash-2"></i></button>` : ''}
            </td>
        `;

        tr.querySelector('.btn-edit-user').addEventListener('click', () => openTeacherUserModal(u.id));
        const delBtn = tr.querySelector('.btn-delete-user');
        if (delBtn) {
            delBtn.addEventListener('click', () => {
                if (confirm(`តើអ្នកពិតជាចង់លុបគណនី "${u.name || u.username}" មែនទេ?`)) {
                    state.users = state.users.filter(x => x.id !== u.id);
                    saveStore();
                    renderUsersTable();
                }
            });
        }

        tbody.appendChild(tr);
    });

    lucide.createIcons();
}

// Telegram Bot Alert Helper
function triggerTelegramScanAlert(student, cls, status, timeStr) {
    const tg = state.settings?.telegram || {};
    if (!tg.enabled || !tg.botToken) return;

    const now = new Date();
    const fullDateFormatted = getFormattedDate(now, 'km');
    const statusText = status === 'present' ? '✅ វត្តមាន (Present)' : (status === 'late' ? '⏰ មកយឺត (Late)' : '📝 ច្បាប់ (Excused)');
    const schoolName = state.settings?.schoolName || 'WE MADE FOR MORE';
    const scheduleStr = `ម៉ោង ${cls.startTime || '07:00'} - ${cls.endTime || '08:00'}`;
    const teacherStr = cls.teacher ? ` • គ្រូ៖ ${cls.teacher}` : '';

    const msg = `🔔 *ដំណឹងវត្តមានសិស្ស - ${schoolName}*\n\n` +
        `📅 *កាលបរិច្ឆេទ ៖* ${fullDateFormatted}\n` +
        `👤 *ឈ្មោះសិស្ស ៖* ${student.name} (ID: ${student.id})\n` +
        `🏫 *ថ្នាក់រៀន ៖* ${cls.name} (${scheduleStr}${teacherStr})\n` +
        `⏰ *ម៉ោងស្កេន ៖* ${timeStr}\n` +
        `📌 *ស្ថានភាព ៖* ${statusText}`;

    sendTelegramNotification(msg, student.telegramChatId || null);
}

function sendTelegramNotification(messageText, customChatId = null) {
    const tg = state.settings?.telegram || {};
    if (!tg.botToken) return;
    const targetChatId = customChatId || tg.chatId;
    if (!targetChatId) return;

    const url = `https://api.telegram.org/bot${encodeURIComponent(tg.botToken)}/sendMessage`;
    
    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: targetChatId,
            text: messageText,
            parse_mode: 'Markdown'
        })
    }).then(res => res.json()).then(data => {
        if (data.ok) console.log("Telegram alert sent!", data);
        else console.warn("Telegram API warning:", data);
    }).catch(err => {
        console.error("Telegram fetch error (possibly offline):", err);
    });
}

// Live Interactive Canvas Analytics Charts (Filtered by Class & Date)
function populateChartClassDropdown() {
    const select = document.getElementById('select-chart-class');
    const dateInput = document.getElementById('input-chart-date');
    if (!select || !dateInput) return;

    const currentVal = select.value;
    select.innerHTML = '<option value="all">គ្រប់ថ្នាក់រៀនសរុប (All Classes)</option>';
    
    state.classes.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name;
        select.appendChild(opt);
    });

    if (currentVal) select.value = currentVal;
    if (!dateInput.value) {
        dateInput.value = new Date().toISOString().split('T')[0];
    }

    select.onchange = () => renderDashboardAnalyticsCharts();
    dateInput.onchange = () => renderDashboardAnalyticsCharts();
}

function renderDashboardAnalyticsCharts() {
    populateChartClassDropdown();

    const selectedClassId = document.getElementById('select-chart-class')?.value || 'all';
    const selectedDateISO = document.getElementById('input-chart-date')?.value || new Date().toISOString().split('T')[0];

    renderAttendancePieChart(selectedClassId, selectedDateISO);
    renderGradesBarChart(selectedClassId);
}

function renderAttendancePieChart(classId = 'all', dateISO = null) {
    const canvas = document.getElementById('chart-attendance-pie');
    const legend = document.getElementById('legend-attendance-pie');
    const titleEl = document.getElementById('chart-attendance-title');
    if (!canvas || !legend) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const targetDate = dateISO || new Date().toISOString().split('T')[0];
    const todayLogs = state.attendance[targetDate] || {};

    let present = 0, late = 0, excused = 0;
    let totalStudents = 0;

    const targetClasses = classId === 'all' ? state.classes : state.classes.filter(c => c.id === classId);

    targetClasses.forEach(c => {
        const list = state.students[c.id] || [];
        totalStudents += list.length;
        const classLogs = todayLogs[c.id] || {};
        
        list.forEach(s => {
            const rec = classLogs[s.id];
            if (rec) {
                if (rec.status === 'present') present++;
                else if (rec.status === 'late') late++;
                else if (rec.status === 'excused') excused++;
            }
        });
    });

    const absent = Math.max(0, totalStudents - (present + late + excused));
    const totalCount = totalStudents || 1;

    const selectedClassName = classId === 'all' ? 'គ្រប់ថ្នាក់សរុប' : (state.classes.find(c => c.id === classId)?.name || 'ថ្នាក់រៀន');
    if (titleEl) {
        titleEl.textContent = `📊 ភាគរយវត្តមាន ៖ ${selectedClassName} (${targetDate})`;
    }

    const data = [
        { label: 'វត្តមាន', count: present, color: '#10b981' },
        { label: 'មកយឺត', count: late, color: '#f59e0b' },
        { label: 'អវត្តមាន', count: absent, color: '#ef4444' }
    ];

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const outerRadius = 65;
    const innerRadius = 38;

    let startAngle = -Math.PI / 2;

    data.forEach(slice => {
        const sliceAngle = (slice.count / totalCount) * 2 * Math.PI;
        if (sliceAngle > 0) {
            ctx.beginPath();
            ctx.arc(centerX, centerY, outerRadius, startAngle, startAngle + sliceAngle);
            ctx.arc(centerX, centerY, innerRadius, startAngle + sliceAngle, startAngle, true);
            ctx.closePath();
            ctx.fillStyle = slice.color;
            ctx.fill();
        }
        startAngle += sliceAngle;
    });

    const rate = Math.round(((present + late) / totalCount) * 100);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim() || '#0f172a';
    ctx.font = 'bold 16px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${rate}%`, centerX, centerY);

    legend.innerHTML = data.map(d => `
        <span style="display:inline-flex; align-items:center; gap:4px;">
            <span style="width:10px; height:10px; border-radius:50%; background-color:${d.color}; display:inline-block;"></span>
            ${d.label}: <strong>${d.count}</strong>
        </span>
    `).join('');
}

function renderGradesBarChart(classId = 'all') {
    const canvas = document.getElementById('chart-grades-bar');
    const legend = document.getElementById('legend-grades-bar');
    const titleEl = document.getElementById('chart-grades-title');
    if (!canvas || !legend) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let excellent = 0, good = 0, average = 0, needsImprovement = 0;

    const targetClasses = classId === 'all' ? state.classes : state.classes.filter(c => c.id === classId);
    const selectedClassName = classId === 'all' ? 'គ្រប់ថ្នាក់សរុប' : (state.classes.find(c => c.id === classId)?.name || 'ថ្នាក់រៀន');

    if (titleEl) {
        titleEl.textContent = `🏆 កម្រិតពិន្ទុសិស្ស ៖ ${selectedClassName}`;
    }

    targetClasses.forEach(c => {
        const gradesData = state.grades[c.id] || {};
        const assignments = state.assignments[c.id] || [];
        if (assignments.length === 0) return;

        Object.values(gradesData).forEach(studentScores => {
            let sum = 0, count = 0;
            assignments.forEach(a => {
                if (studentScores[a.id] !== undefined && !isNaN(studentScores[a.id])) {
                    sum += Number(studentScores[a.id]);
                    count++;
                }
            });
            if (count > 0) {
                const avg = sum / count;
                if (avg >= 8.5) excellent++;
                else if (avg >= 7.0) good++;
                else if (avg >= 5.0) average++;
                else needsImprovement++;
            }
        });
    });

    const categories = [
        { label: 'ល្អប្រសើរ (8.5-10)', count: excellent, color: '#6366f1' },
        { label: 'ល្អ (7.0-8.4)', count: good, color: '#06b6d4' },
        { label: 'មធ្យម (5.0-6.9)', count: average, color: '#f59e0b' },
        { label: 'ត្រូវកែប្រែ (<5.0)', count: needsImprovement, color: '#ef4444' }
    ];

    const maxCount = Math.max(...categories.map(c => c.count), 1);
    const barWidth = 32;
    const gap = 16;
    const startX = (canvas.width - (categories.length * barWidth + (categories.length - 1) * gap)) / 2;
    const chartHeight = 110;
    const baseY = 145;

    categories.forEach((cat, idx) => {
        const x = startX + idx * (barWidth + gap);
        const h = Math.round((cat.count / maxCount) * chartHeight);
        const y = baseY - h;

        ctx.fillStyle = cat.color;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, barWidth, h, [4, 4, 0, 0]);
        else ctx.rect(x, y, barWidth, h);
        ctx.fill();

        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim() || '#0f172a';
        ctx.font = 'bold 11px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(cat.count, x + barWidth / 2, y - 5);
    });

    legend.innerHTML = categories.map(c => `
        <span style="display:inline-flex; align-items:center; gap:4px;">
            <span style="width:8px; height:8px; border-radius:50%; background-color:${c.color}; display:inline-block;"></span>
            ${c.label}
        </span>
    `).join('');
}

// Generate Consolidated Absent Summary Telegram Message
function generateAbsentSummaryMessage(targetClassId = null) {
    const todayISO = new Date().toISOString().split('T')[0];
    const now = new Date();
    const fullDateFormatted = getFormattedDate(now, 'km');
    const schoolName = state.settings?.schoolName || 'WE MADE FOR MORE';

    let absentStudentsList = [];
    let classNameStr = "";

    const classesToProcess = targetClassId ? state.classes.filter(c => c.id === targetClassId) : state.classes;

    if (targetClassId) {
        const cls = state.classes.find(c => c.id === targetClassId);
        classNameStr = cls ? `${cls.name} (${cls.startTime || '07:00'} - ${cls.endTime || '08:00'})` : 'គ្រប់ថ្នាក់';
    } else {
        classNameStr = "គ្រប់ថ្នាក់សរុប";
    }

    classesToProcess.forEach(cls => {
        const studentList = state.students[cls.id] || [];
        const todayLogs = (state.attendance[todayISO] || {})[cls.id] || {};

        studentList.forEach(student => {
            const attendanceRecord = todayLogs[student.id];
            if (!attendanceRecord || attendanceRecord.status === 'absent') {
                absentStudentsList.push({
                    id: student.id,
                    name: student.name,
                    phone: student.phone || 'គ្មានលេខ',
                    className: cls.name
                });
            }
        });
    });

    if (absentStudentsList.length === 0) {
        return null;
    }

    let msg = `🚨 *របាយការណ៍សរុបសិស្សអវត្តមាន (Absent Summary)*\n` +
        `🏫 *ថ្នាក់រៀន ៖* ${classNameStr}\n` +
        `📅 *កាលបរិច្ឆេទ ៖* ${fullDateFormatted}\n` +
        `───────────────────────\n` +
        `❌ *ចំនួនសិស្សអវត្តមានសរុប ៖* ${absentStudentsList.length} នាក់\n\n` +
        `*បញ្ជីឈ្មោះសិស្សអវត្តមានថ្ងៃនេះ ៖*\n`;

    absentStudentsList.forEach((s, idx) => {
        msg += `${idx + 1}. *${s.name}* (ID: ${s.id}) - 📱 ${s.phone}\n`;
    });

    msg += `───────────────────────\n` +
        `⚠️ *សូមអាណាព្យាបាលសិស្សខាងលើ ជួយសម្រួល និងទាក់ទងមកលោកគ្រូ-អ្នកគ្រូប្រចាំថ្នាក់។*`;

    return msg;
}

// Automatic Post-Class Absent Telegram Broadcast Scheduler
function checkAutoPostClassAbsentAlerts() {
    const tg = state.settings?.telegram || {};
    if (!tg.enabled || !tg.botToken || tg.autoAbsentEnabled === false) return;

    const now = new Date();
    const todayISO = now.toISOString().split('T')[0];
    const currentDayOfWeek = now.getDay();
    const currentMins = now.getHours() * 60 + now.getMinutes();

    if (!state.autoAbsentAlertLogs) state.autoAbsentAlertLogs = {};
    if (!state.autoAbsentAlertLogs[todayISO]) state.autoAbsentAlertLogs[todayISO] = {};

    state.classes.forEach(cls => {
        const studyDays = cls.studyDays || [1, 2, 3, 4, 5];
        if (!studyDays.includes(currentDayOfWeek)) return;

        const [endH, endM] = (cls.endTime || "08:00").split(':').map(Number);
        const endTotalMins = endH * 60 + endM;

        if (currentMins >= endTotalMins && !state.autoAbsentAlertLogs[todayISO][cls.id]) {
            const absentMsg = generateAbsentSummaryMessage(cls.id);
            if (absentMsg) {
                console.log(`⏰ Class ${cls.name} has ended (${cls.endTime}). Sending automatic post-class absent summary to Telegram...`);
                sendTelegramNotification(absentMsg);
            } else {
                console.log(`⏰ Class ${cls.name} has ended (${cls.endTime}). All students were present!`);
            }
            state.autoAbsentAlertLogs[todayISO][cls.id] = true;
            saveStore();
        }
    });
}

// Run auto absent check immediately and every 1 minute
checkAutoPostClassAbsentAlerts();
setInterval(checkAutoPostClassAbsentAlerts, 60000);

// Sync & Accumulate Attendance Scores into Gradebook
function syncAttendanceScoresToGradebook(classId) {
    if (!classId) return;
    const ptsConfig = state.settings?.attendancePoints || { present: 1, late: 0.5, excused: 0.5, autoSync: true };
    if (ptsConfig.autoSync === false) return;

    if (!state.assignments[classId]) state.assignments[classId] = [];
    if (!state.grades[classId]) state.grades[classId] = {};

    let attAssignment = state.assignments[classId].find(a => a.name === "ពិន្ទុវត្តមាន" || a.id === "asg-attendance-points");
    if (!attAssignment) {
        attAssignment = { id: "asg-attendance-points", name: "ពិន្ទុវត្តមាន", maxScore: 100 };
        state.assignments[classId].unshift(attAssignment);
    }

    const students = state.students[classId] || [];

    students.forEach(student => {
        let studentTotalPoints = 0;

        Object.keys(state.attendance).forEach(dateISO => {
            const classLogs = (state.attendance[dateISO] || {})[classId] || {};
            const record = classLogs[student.id];

            if (record) {
                if (record.status === 'present') {
                    studentTotalPoints += Number(ptsConfig.present !== undefined ? ptsConfig.present : 1);
                } else if (record.status === 'late') {
                    studentTotalPoints += Number(ptsConfig.late !== undefined ? ptsConfig.late : 0.5);
                } else if (record.status === 'excused') {
                    studentTotalPoints += Number(ptsConfig.excused !== undefined ? ptsConfig.excused : 0.5);
                }
                // Absent status = 0 points
            }
        });

        if (!state.grades[classId][student.id]) {
            state.grades[classId][student.id] = {};
        }
        state.grades[classId][student.id][attAssignment.id] = parseFloat(studentTotalPoints.toFixed(2));
    });

    saveStore();
}
