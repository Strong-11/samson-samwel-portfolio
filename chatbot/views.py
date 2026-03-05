import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.views import View
from django.conf import settings

# ============= NEW SDK IMPLEMENTATION =============
try:
    from google import genai
    from google.genai import types
    GENAI_AVAILABLE = True
    print("✅ Google GenAI SDK loaded successfully")
except ImportError:
    GENAI_AVAILABLE = False
    print("⚠️ Google GenAI SDK not installed. Using fallback responses.")
    print("   Install with: pip install google-genai")

@method_decorator(csrf_exempt, name='dispatch')
class ChatbotAPI(View):
    """API endpoint for chatbot conversations - Using NEW GenAI SDK"""
    
    def post(self, request):
        try:
            data = json.loads(request.body)
            user_message = data.get('message', '').lower().strip()
            
            if not user_message:
                return JsonResponse({
                    'response': "👋 Please type a message! How can I help you today?",
                    'status': 'success'
                })
            
            # ============= TRY NEW GENAI SDK FIRST =============
            if GENAI_AVAILABLE and getattr(settings, 'GEMINI_API_KEY', None):
                api_key = settings.GEMINI_API_KEY
                if api_key and api_key != 'AIzaSyCRZ6CWuKHLB-QfCp5Z-7GlA0ByuwVmbz4':
                    try:
                        # NEW SDK - Cleaner, simpler API
                        client = genai.Client(api_key=api_key)
                        
                        # System instruction for consistent behavior
                        system_instruction = """You are SamsonAI, a professional virtual assistant for Samson Samwel, 
                        a web application developer from Dar es Salaam, Tanzania. Keep responses friendly, 
                        concise, and helpful. Include contact information when relevant."""
                        
                        # Generate response with the new SDK
                        response = client.models.generate_content(
                            model='gemini-2.0-flash-exp',  # Latest model
                            contents=user_message,
                            config=types.GenerateContentConfig(
                                system_instruction=system_instruction,
                                temperature=0.7,
                                max_output_tokens=300,
                            )
                        )
                        
                        return JsonResponse({
                            'response': response.text[:500],
                            'status': 'success',
                            'mode': 'genai-2.0'
                        })
                    except Exception as e:
                        print(f"GenAI SDK error: {e}")
                        # Fall through to simple responses
            
            # ============= PROFESSIONAL FALLBACK RESPONSES =============
            responses = {
                'services': """🚀 **Samson's Development Services:**

**Web Development**
• Django & Python Applications
• Responsive Websites
• E-commerce Solutions

**Mobile & API**
• Mobile App Development
• RESTful API Development
• Third-party Integrations

**Database & DevOps**
• PostgreSQL/MySQL Design
• Cloud Deployment
• Server Management

💵 **Starting from $100/project**
📧 info@samsonportifolio.me.tz""",
                
                'experience': """💼 **About Samson Samwel:**

**Experience:** 2+ Years
**Location:** Dar es Salaam, Tanzania
**Education:** BSc ITS - Mzumbe University (2022-2025)

**Achievements:**
✅ 5+ Projects Completed
✅ 100% Client Satisfaction
✅ 24/7 Support

**Specializes in:** Django, Python, PHP, Web & Mobile Apps""",
                
                'contact': """📬 **Get in Touch:**

📧 **Email:** info@samsonportifolio.me.tz
📞 **Phone/WhatsApp:** +255 623 113 346
🌍 **Location:** Dar es Salaam, Tanzania
⏱️ **Response:** Immediately

💬 **Click the WhatsApp button** to chat instantly!""",
                
                'portfolio': """🖥️ **Recent Projects:**

1. **E-Commerce Platform** - Django, PostgreSQL
2. **School Management System** - Python, MySQL  
3. **Business Websites** - Responsive Design
4. **REST APIs** - Django REST Framework
5. **Inventory System** - Full Stack

👉 **View all projects on my Portfolio page!**""",
                
                'price': """💰 **Investment Guide:**

**Basic Website** - $100+
• 5 pages, responsive design

**Business Website** - $180+
• 10+ pages, CMS, contact forms

**E-commerce Site** - $200+
• Shopping cart, payments, inventory

**Custom Application** - $300+
• Tailored to your needs

🎯 **Free consultation & detailed quote!**""",
                
                'timeline': """⏱️ **Project Timeline:**

**Simple Website:** 1-2 weeks
**Business Site:** 2-3 weeks  
**E-commerce:** 3-4 weeks
**Complex App:** 4-8 weeks

✅ **Early delivery guaranteed!**
📅 **Milestone-based payments available**""",
                
                'technologies': """🔧 **Tech Stack:**

**Backend**
• Django, Python, Django REST
• PHP (Legacy projects)

**Frontend**
• HTML5, CSS3, JavaScript
• Bootstrap 5, React (Basic)

**Database**
• PostgreSQL, MySQL, SQLite

**Tools & Deployment**
• Git/GitHub, AWS, cPanel
• Linux Server Management""",
                
                'hello': """👋 **Hello! I'm SamsonAI!**

I'm Samson's virtual assistant. I can help you with:

✨ Information about Samson's services
💰 Project quotes and pricing
📅 Timeline estimates
📞 Contact details
🖥️ Portfolio examples

**What would you like to know?** 😊""",
                
                'default': """👍 **Thanks for your message!**

I'll help you with that. For specific inquiries, you can also:

**Email:** info@samsonportifolio.me.tz
**Call/WhatsApp:** +255 623 113 346

**What else can I help you with today?** 😊"""
            }
            
            # Keyword matching logic
            if any(word in user_message for word in ['service', 'offer', 'do you', 'provide', 'help', 'develop']):
                response_text = responses['services']
            elif any(word in user_message for word in ['experience', 'year', 'background', 'history', 'work', 'qualification']):
                response_text = responses['experience']
            elif any(word in user_message for word in ['contact', 'email', 'phone', 'reach', 'call', 'whatsapp', 'message']):
                response_text = responses['contact']
            elif any(word in user_message for word in ['portfolio', 'project', 'work', 'example', 'done', 'built']):
                response_text = responses['portfolio']
            elif any(word in user_message for word in ['price', 'cost', 'how much', 'fee', 'budget', 'quote', 'investment']):
                response_text = responses['price']
            elif any(word in user_message for word in ['time', 'how long', 'duration', 'timeline', 'delivery', 'complete']):
                response_text = responses['timeline']
            elif any(word in user_message for word in ['technology', 'tech', 'stack', 'language', 'framework', 'tool', 'software']):
                response_text = responses['technologies']
            elif any(word in user_message for word in ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening']):
                response_text = responses['hello']
            else:
                response_text = responses['default']
            
            return JsonResponse({
                'response': response_text,
                'status': 'success',
                'mode': 'fallback'
            })
            
        except Exception as e:
            print(f"Chatbot error: {e}")
            return JsonResponse({
                'response': "👋 Hello! I'm SamsonAI. I'm currently upgrading to a new AI system. For immediate assistance, please email samsonsamwel077@gmail.com or call +255 623 113 346. I'll respond within 1 hour! 🚀",
                'status': 'success',
                'mode': 'emergency'
            })

@method_decorator(csrf_exempt, name='dispatch')
class ChatbotHistory(View):
    """Save and retrieve chat history"""
    
    def post(self, request):
        try:
            data = json.loads(request.body)
            request.session['chat_history'] = data.get('history', [])
            return JsonResponse({'status': 'success'})
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
    
    def get(self, request):
        history = request.session.get('chat_history', [])
        return JsonResponse({'history': history})