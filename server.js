const express = require('express');
const app = express();

// استخدام منفذ البيئة أو 3000 كقيمة افتراضية (مهم جداً لبيئة Hostinger)
const port = process.env.PORT || 3000;

// كود واجهة المستخدم (HTML + CSS + JS)
const htmlContent = `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>مولد كلمات مرور قوية</title>
    <!-- استدعاء Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- استدعاء خط تجوال لدعم لغة عربية أنيقة -->
    <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Tajawal', sans-serif; }
        .glass-card {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
        }
    </style>
</head>
<body class="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 min-h-screen flex items-center justify-center p-4">
    
    <div class="glass-card rounded-2xl shadow-2xl p-8 w-full max-w-lg text-center border border-gray-100">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">مولد كلمات مرور قوية 🔐</h1>
        <p class="text-gray-500 mb-8">احمِ حساباتك بكلمة مرور معقدة وآمنة</p>
        
        <!-- شاشة عرض كلمة المرور وزر النسخ -->
        <div class="relative mb-6">
            <input type="text" id="passwordDisplay" readonly 
                class="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 text-xl text-center font-mono rounded-xl py-4 px-12 focus:outline-none focus:border-purple-500 transition-colors shadow-inner cursor-default"
                placeholder="انقر لتوليد كلمة مرور" dir="ltr">
            
            <!-- زر النسخ (متموضع داخل حقل الإدخال) -->
            <button onclick="copyPassword()" id="copyBtn"
                class="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 p-2.5 rounded-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                title="نسخ إلى الحافظة">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
            </button>
        </div>

        <!-- زر التوليد -->
        <button onclick="generatePassword()" 
            class="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-purple-300">
            توليد كلمة مرور جديدة ⚡
        </button>
        
        <!-- رسالة التأكيد المخفية -->
        <div id="copyMessage" class="mt-4 text-emerald-600 font-bold opacity-0 transition-opacity duration-300 flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            تم النسخ إلى الحافظة بنجاح!
        </div>
    </div>

    <script>
        // دالة توليد كلمة المرور
        function generatePassword() {
            const length = 16; // طول كلمة المرور
            const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            const lowercase = "abcdefghijklmnopqrstuvwxyz";
            const numbers = "0123456789";
            const symbols = "!@#$%^&*()_+~|}{[]:;?><,./-=";
            
            const allChars = uppercase + lowercase + numbers + symbols;
            let password = "";
            
            // ضمان وجود حرف واحد على الأقل من كل نوع
            password += uppercase[Math.floor(Math.random() * uppercase.length)];
            password += lowercase[Math.floor(Math.random() * lowercase.length)];
            password += numbers[Math.floor(Math.random() * numbers.length)];
            password += symbols[Math.floor(Math.random() * symbols.length)];
            
            // إكمال باقي طول كلمة المرور بشكل عشوائي
            for (let i = 4; i < length; i++) {
                password += allChars[Math.floor(Math.random() * allChars.length)];
            }
            
            // خلط أحرف كلمة المرور لضمان عدم توقع الترتيب
            password = password.split('').sort(() => 0.5 - Math.random()).join('');
            
            // عرض الكلمة في الشاشة
            document.getElementById('passwordDisplay').value = password;
            
            // إخفاء رسالة النسخ إذا كانت ظاهرة
            document.getElementById('copyMessage').classList.remove('opacity-100');
            document.getElementById('copyMessage').classList.add('opacity-0');
        }

        // دالة نسخ كلمة المرور للحافظة
        function copyPassword() {
            const passwordField = document.getElementById('passwordDisplay');
            if (!passwordField.value) return;
            
            // استخدام واجهة Clipboard API الحديثة
            navigator.clipboard.writeText(passwordField.value).then(() => {
                // إظهار رسالة النجاح
                const msg = document.getElementById('copyMessage');
                msg.classList.remove('opacity-0');
                msg.classList.add('opacity-100');
                
                // إخفاء الرسالة بعد ثانيتين
                setTimeout(() => {
                    msg.classList.remove('opacity-100');
                    msg.classList.add('opacity-0');
                }, 2000);
            }).catch(err => {
                console.error('فشل في نسخ النص: ', err);
                // طريقة بديلة للمتصفحات القديمة
                passwordField.select();
                document.execCommand('copy');
            });
        }

        // توليد كلمة مرور تلقائياً عند تحميل الصفحة لأول مرة
        window.onload = generatePassword;
    </script>
</body>
</html>
`;

// إعداد المسار الرئيسي لإرسال كود HTML
app.get('/', (req, res) => {
    res.send(htmlContent);
});

// تشغيل الخادم
app.listen(port, () => {
    console.log(`Server is running successfully on port ${port}`);
});