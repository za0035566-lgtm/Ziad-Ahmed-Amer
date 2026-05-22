from flask import Flask, render_template, request, jsonify, session
from datetime import datetime
import secrets

app = Flask(__name__)
app.secret_key = secrets.token_hex(16)

# نظام التقديرات المتطور مع وصف لكل تقدير
GRADE_SYSTEM = {
    'ممتاز': {'min': 90, 'color': '#2ecc71', 'icon': '🌟', 'description': 'أحسنت! أداء رائع ومتميز'},
    'جيد جداً': {'min': 75, 'color': '#3498db', 'icon': '⭐', 'description': 'عمل جيد جداً، واصل التميز'},
    'جيد': {'min': 60, 'color': '#f39c12', 'icon': '👍', 'description': 'جيد، يمكنك التحسن أكثر'},
    'راسب': {'min': 0, 'color': '#e74c3c', 'icon': '📚', 'description': 'تحتاج للمذاكرة أكثر، لا تيأس'}
}

def calculate_grade_advanced(score):
    """حساب التقدير مع معلومات إضافية"""
    for grade, info in GRADE_SYSTEM.items():
        if score >= info['min']:
            return {
                'name': grade,
                'color': info['color'],
                'icon': info['icon'],
                'description': info['description']
            }
    return None

def get_motivation_message(grade, score):
    """رسائل تحفيزية حسب التقدير"""
    messages = {
        'ممتاز': ['أنت نجم! ✨', 'عبقري! 🧠', 'مذهل! 🎯'],
        'جيد جداً': ['تقترب من القمة! 🚀', 'مجهود رائع! 💪', 'واصل التميز! 🌟'],
        'جيد': ['خطوة بخطوة للقمة! 🏔️', 'ممتاز، واصل! 📈', 'تحسن مستمر! 🔥'],
        'راسب': ['النجاح يبدأ من الفشل! 💫', 'تعلم من أخطائك! 🎯', 'محاولة جديدة = نجاح جديد! 🌅']
    }
    import random
    return random.choice(messages.get(grade, ['أنت الأفضل! 🌟']))

@app.route('/', methods=['GET', 'POST'])
def index():
    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        score = request.form.get('score', '')
        
        if not name:
            return render_template('index.html', error='الرجاء إدخال الاسم')
        
        try:
            score = float(score)
            if score < 0 or score > 100:
                return render_template('index.html', error='الدرجة يجب أن تكون بين 0 و 100')
            
            # حساب التقدير المتطور
            grade_info = calculate_grade_advanced(score)
            motivation = get_motivation_message(grade_info['name'], score)
            
            # حفظ النتيجة في الجلسة
            if 'history' not in session:
                session['history'] = []
            
            session['history'].append({
                'name': name,
                'score': score,
                'grade': grade_info['name'],
                'time': datetime.now().strftime('%H:%M:%S')
            })
            
            # الاحتفاظ بآخر 5 نتائج فقط
            if len(session['history']) > 5:
                session['history'] = session['history'][-5:]
            
            return render_template('index.html',
                                 name=name,
                                 score=score,
                                 grade=grade_info['name'],
                                 grade_color=grade_info['color'],
                                 grade_icon=grade_info['icon'],
                                 grade_desc=grade_info['description'],
                                 motivation=motivation,
                                 history=session['history'])
            
        except ValueError:
            return render_template('index.html', error='الرجاء إدخال رقم صحيح')
    
    return render_template('index.html', history=session.get('history', []))

@app.route('/api/calculate', methods=['POST'])
def api_calculate():
    """API للحساب بدون واجهة"""
    data = request.json
    try:
        score = float(data.get('score', 0))
        grade_info = calculate_grade_advanced(score)
        return jsonify({
            'success': True,
            'grade': grade_info['name'],
            'icon': grade_info['icon'],
            'color': grade_info['color']
        })
    except:
        return jsonify({'success': False, 'error': 'خطأ في الحساب'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)