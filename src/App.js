import React, { useState, useEffect } from 'react';
import { Download, Star, Users, TrendingUp, Shield, Zap, Menu, X, Play, ExternalLink } from 'lucide-react';

export default function AshPayWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeReviewFilter, setActiveReviewFilter] = useState('all');
  const [allReviews, setAllReviews] = useState([]);
  const [displayedReviews, setDisplayedReviews] = useState(12);
  const [ratingCount, setRatingCount] = useState(8678);
  const [reviewCount, setReviewCount] = useState(1266);
  const [showModal, setShowModal] = useState(false);

  const firstNames = ['Rajesh', 'Priya', 'Amit', 'Neha', 'Vikram', 'Sanya', 'Arjun', 'Divya', 'Rohit', 'Kavya'];
  const lastNames = ['Kumar', 'Singh', 'Patel', 'Sharma', 'Gupta', 'Reddy', 'Verma', 'Kapoor', 'Nair', 'Desai'];
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Jaipur', 'Chandigarh', 'Lucknow'];
  const messages = ['शानदार! सबसे अच्छा payment app है।', 'Perfect! Fast and secure.', 'बहुत बढ़िया एप्लिकेशन है।', 'Outstanding! Best payments app ever!'];

  const baseReviews = [
    { name: 'Rajesh Kumar', city: 'Mumbai', rating: 5, text: 'बहुत अच्छा एप्लिकेशन है। तुरंत पैसे मिल जाते हैं।', verified: true, timestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) },
    { name: 'Priya Singh', city: 'Delhi', rating: 5, text: 'Outstanding app! Withdrawal process is super fast.', verified: true, timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    { name: 'Amit Patel', city: 'Bangalore', rating: 4, text: 'बहुत ही बढ़िया है। Interface बहुत आसान है।', verified: true, timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
    { name: 'Neha Sharma', city: 'Pune', rating: 5, text: 'Simply amazing! Commission rate is the best.', verified: true, timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
    { name: 'Vikram Singh', city: 'Hyderabad', rating: 5, text: 'शानदार! Support team बहुत helpful है।', verified: true, timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    { name: 'Sanya Gupta', city: 'Kolkata', rating: 5, text: 'Best fintech app I have used. Secure and fast.', verified: true, timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000) },
    { name: 'Arjun Reddy', city: 'Chennai', rating: 4, text: 'बहुत अच्छा। Referral commission भी अच्छे हैं।', verified: true, timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) },
    { name: 'Divya Verma', city: 'Jaipur', rating: 5, text: 'Absolutely love this app! Easy to use.', verified: true, timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000) },
    { name: 'Rohit Malhotra', city: 'Chandigarh', rating: 5, text: 'सबसे बेस्ट एप्लिकेशन है।', verified: true, timestamp: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000) },
    { name: 'Kavya Nair', city: 'Kochi', rating: 5, text: 'Fantastic app! Money transfers are instant!', verified: true, timestamp: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000) },
  ];

  const generateRandomReview = () => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const rating = Math.random() > 0.15 ? 5 : 4;
    const message = messages[Math.floor(Math.random() * messages.length)];
    
    const now = new Date();
    const daysAgo = Math.floor(Math.random() * 30);
    const hoursAgo = Math.floor(Math.random() * 24);
    const minutesAgo = Math.floor(Math.random() * 60);
    
    const reviewDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000 - hoursAgo * 60 * 60 * 1000 - minutesAgo * 60 * 1000);

    return {
      name: `${firstName} ${lastName}`,
      city,
      rating,
      text: message,
      verified: true,
      timestamp: reviewDate,
      id: Math.random()
    };
  };

  useEffect(() => {
    const initialRandomReviews = [];
    for (let i = 0; i < 40; i++) {
      initialRandomReviews.push(generateRandomReview());
    }
    const combined = [...baseReviews.map((r, idx) => ({ ...r, id: `base-${idx}` })), ...initialRandomReviews];
    const sorted = combined.sort((a, b) => b.timestamp - a.timestamp);
    setAllReviews(sorted);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newReview = generateRandomReview();
      setAllReviews(prev => {
        const updated = [newReview, ...prev];
        return updated.sort((a, b) => b.timestamp - a.timestamp);
      });
      setReviewCount(prev => prev + 1);
      setRatingCount(prev => prev + 1);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { icon: <Users className="w-8 h-8" />, number: '50K+', label: 'Active Users' },
    { icon: <TrendingUp className="w-8 h-8" />, number: '₹100Cr+', label: 'Transactions' },
    { icon: <Zap className="w-8 h-8" />, number: '24/7', label: 'Support' },
    { icon: <Shield className="w-8 h-8" />, number: '100%', label: 'Secure' },
  ];

  const features = [
    { icon: '⚡', title: 'Instant Transfers', desc: 'Money reaches in seconds' },
    { icon: '💰', title: '4% Commission', desc: 'Best rates in the market' },
    { icon: '🎁', title: 'Earn Rewards', desc: 'Referral bonuses up to ₹200' },
    { icon: '🔒', title: 'Bank-Level Security', desc: 'Military-grade encryption' },
    { icon: '📱', title: 'Easy Interface', desc: 'Simple & intuitive design' },
    { icon: '🌍', title: '24/7 Support', desc: 'Always here to help' },
  ];

  const averageRating = 4.6;
  const ratingDistribution = { 5: 85, 4: 15, 3: 0 };

  const filteredReviews = activeReviewFilter === 'all' ? allReviews : allReviews.filter(r => r.rating === parseInt(activeReviewFilter));
  const visibleReviews = filteredReviews.slice(0, displayedReviews);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-purple-500/20 py-3' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Zap className="w-4 h-4 md:w-6 md:h-6" />
              </div>
              <span className="text-lg md:text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">AshPay</span>
            </div>
            
            <div className="hidden md:flex gap-8">
              <a href="#features" className="hover:text-purple-400 transition text-sm">Features</a>
              <a href="#reviews" className="hover:text-purple-400 transition text-sm">Reviews</a>
              <a href="#download" className="hover:text-purple-400 transition text-sm">Download</a>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 space-y-2 pb-4">
              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  document.getElementById('download').scrollIntoView({ behavior: 'smooth' });
                }}
                className="block w-full px-4 py-2 hover:text-purple-400 transition text-sm bg-white/5 rounded-lg text-left"
              >
                📥 Download Now
              </button>
              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  document.getElementById('reviews').scrollIntoView({ behavior: 'smooth' });
                }}
                className="block w-full px-4 py-2 hover:text-purple-400 transition text-sm bg-white/5 rounded-lg text-left"
              >
                ⭐ Reviews
              </button>
              <a 
                href="https://tawk.to/chat/68e9e2d6ca0084195466fbe0/1j78ps654"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2 hover:text-purple-400 transition text-sm bg-white/5 rounded-lg"
              >
                💬 Contact Me
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-60 md:w-80 h-60 md:h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-60 md:w-80 h-60 md:h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-block mb-4 md:mb-6 px-3 md:px-4 py-1.5 md:py-2 bg-purple-500/20 border border-purple-500/50 rounded-full backdrop-blur-sm">
            <span className="text-purple-300 text-xs md:text-sm font-semibold">🚀 #1 Payment App in India</span>
          </div>
          
          <h1 className="text-3xl md:text-7xl font-black mb-4 md:mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">Fast. Secure. Rewarding.</span>
          </h1>
          
          <p className="text-base md:text-2xl text-gray-300 mb-6 md:mb-8 max-w-3xl mx-auto">
            Experience the future of digital payments with instant transfers, best-in-market rates, and incredible rewards.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-8 md:mb-12">
            <a href="https://download1583.mediafire.com/4hpgy4qmlvcglC8N-QPxnsEbUDNS06Nm_d-QsDoqDOaHk2tHFI1Ul2W0yImCSnPjQ1b5oRM4BJbnSLwKtL9EaM62015DmlBHs2A9UiQ5KB7T2Q6vVtXhyYATIXwcpn4Ctcf4N9a6auLJ5U2LoU0MxcX2RbskClW2ozzxN-W1ELQylqk/xri39qfcp26iah9/AshPay.apk" download className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-bold text-sm md:text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
              <Download className="w-5 h-5 md:w-6 md:h-6" />
              Download Now
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 max-w-3xl mx-auto">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-xl p-3 md:p-4 rounded-xl border border-white/10 hover:border-purple-500/50 transition-all hover:bg-purple-500/5 transform hover:scale-105 duration-300">
                <div className="text-purple-400 mb-2 flex justify-center">{stat.icon}</div>
                <div className="text-lg md:text-2xl font-bold">{stat.number}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 md:py-20 px-4 bg-black/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-2xl md:text-5xl font-black mb-2 md:mb-4">Powerful Features</h2>
            <p className="text-sm md:text-xl text-gray-400">Everything you need for seamless payments</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {features.map((feature, i) => (
              <div key={i} className="group bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-xl p-5 md:p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:bg-purple-500/10 transform hover:scale-105">
                <div className="text-3xl md:text-5xl mb-3 md:mb-4 group-hover:scale-125 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-lg md:text-2xl font-bold mb-1 md:mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm md:text-base">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-2xl md:text-5xl font-black mb-2 md:mb-4">Loved by Users</h2>
            <p className="text-sm md:text-xl text-gray-400">Join thousands of happy users in India</p>
          </div>

          {/* Rating Summary */}
          <div className="grid md:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-12">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 md:p-8 rounded-2xl border border-white/20 col-span-full md:col-span-1">
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-black mb-2 bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">{averageRating}</div>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 md:w-5 h-4 md:h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-gray-400 text-sm md:text-base">{ratingCount.toLocaleString()} Ratings</div>
                <div className="text-gray-500 text-xs md:text-sm mt-1">{reviewCount.toLocaleString()} Reviews</div>
              </div>
            </div>

            {/* Rating Distribution */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 md:p-8 rounded-2xl border border-white/20 col-span-full md:col-span-2">
              {[5, 4, 3].map((stars) => {
                const percentage = ratingDistribution[stars] || 0;
                return (
                  <div key={stars} className="mb-3 md:mb-4">
                    <div className="flex items-center gap-2 md:gap-3 mb-1 md:mb-2">
                      <div className="flex gap-0.5 md:gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 md:w-4 h-3 md:h-4 ${i < stars ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}`} />
                        ))}
                      </div>
                      <span className="text-xs md:text-sm text-gray-400 w-8">{percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-1.5 md:h-2">
                      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-1.5 md:h-2 rounded-full transition-all duration-500" style={{ width: `${percentage}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 justify-center mb-6 md:mb-8 flex-wrap">
            <button onClick={() => { setActiveReviewFilter('all'); setDisplayedReviews(12); }} className={`px-3 md:px-6 py-1.5 md:py-2 rounded-full font-semibold transition-all text-xs md:text-sm ${activeReviewFilter === 'all' ? 'bg-purple-500 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}>
              All ({allReviews.length})
            </button>
            {[5, 4, 3].map((rating) => {
              const count = allReviews.filter(r => r.rating === rating).length;
              return (
                <button key={rating} onClick={() => { setActiveReviewFilter(rating.toString()); setDisplayedReviews(12); }} className={`px-3 md:px-6 py-1.5 md:py-2 rounded-full font-semibold transition-all flex items-center gap-1 text-xs md:text-sm ${activeReviewFilter === rating.toString() ? 'bg-purple-500 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}>
                  {rating} <Star className="w-3 md:w-4 h-3 md:h-4 fill-current" /> ({count})
                </button>
              );
            })}
          </div>

          {/* Reviews Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 mb-8 md:mb-12">
            {visibleReviews.map((review, i) => (
              <div key={review.id} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-4 md:p-6 rounded-xl border border-white/20 hover:border-purple-500/50 transition-all duration-300 hover:bg-purple-500/10" style={{ animation: `slideIn 0.5s ease-out ${i * 0.1}s backwards` }}>
                <div className="flex justify-between items-start mb-2 md:mb-3">
                  <div className="min-w-0">
                    <div className="font-bold text-sm md:text-lg truncate">{review.name}</div>
                    <div className="text-xs md:text-sm text-gray-400">{review.city}</div>
                  </div>
                  {review.verified && <div className="bg-green-500/20 px-1.5 md:px-2 py-0.5 md:py-1 rounded text-xs text-green-400 font-semibold flex-shrink-0 ml-2">✓</div>}
                </div>
                
                <div className="flex gap-0.5 md:gap-1 mb-2 md:mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 md:w-4 h-3 md:h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}`} />
                  ))}
                </div>
                
                <p className="text-gray-300 mb-2 md:mb-3 text-xs md:text-sm line-clamp-3">{review.text}</p>
                
                <div className="text-xs text-gray-500">
                  {review.timestamp ? review.timestamp.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : review.date}
                </div>
              </div>
            ))}
          </div>

          {displayedReviews < filteredReviews.length && (
            <div className="text-center">
              <button onClick={() => setDisplayedReviews(prev => prev + 12)} className="px-6 md:px-8 py-2 md:py-3 border-2 border-purple-500 rounded-xl font-bold text-sm md:text-base hover:bg-purple-500/20 transition-all">
                Load More Reviews ({filteredReviews.length - displayedReviews} remaining)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-12 md:py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 md:w-96 h-64 md:h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-6xl font-black mb-4 md:mb-6">Ready to Get Started?</h2>
          <p className="text-sm md:text-xl text-gray-300 mb-6 md:mb-8">Download AshPay now and start earning today!</p>

          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-1 inline-block mb-6 md:mb-8 animate-pulse">
            <a href="https://download1583.mediafire.com/4hpgy4qmlvcglC8N-QPxnsEbUDNS06Nm_d-QsDoqDOaHk2tHFI1Ul2W0yImCSnPjQ1b5oRM4BJbnSLwKtL9EaM62015DmlBHs2A9UiQ5KB7T2Q6vVtXhyYATIXwcpn4Ctcf4N9a6auLJ5U2LoU0MxcX2RbskClW2ozzxN-W1ELQylqk/xri39qfcp26iah9/AshPay.apk" download className="bg-slate-900 hover:bg-slate-800 transition-all px-6 md:px-8 py-3 md:py-4 rounded-3xl font-bold text-sm md:text-lg flex items-center gap-2 md:gap-3 group inline-block">
              <Download className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-125 transition-transform" />
              Download
              <ExternalLink className="w-4 md:w-5 h-4 md:h-5" />
            </a>
          </div>

          <p className="text-gray-400 text-xs md:text-base">Available on Android 8 and above • Less than 20 MB • Free</p>

          <button onClick={() => setShowModal(true)} className="mt-6 md:mt-8 group relative px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-sm md:text-base hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110 inline-flex items-center gap-2 md:gap-3 overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <span className="relative z-10 text-xl md:text-2xl group-hover:animate-bounce">📱</span>
            <span className="relative z-10">How to Use App</span>
            <span className="relative z-10 text-lg md:text-xl group-hover:animate-pulse">✨</span>
          </button>

          {/* How to Use Modal */}
          {showModal && (
            <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/70 backdrop-blur-sm pt-20 overflow-y-auto">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl max-w-4xl w-full border border-purple-500/30 mb-20">
                <div className="sticky top-0 bg-black/50 backdrop-blur-xl p-4 md:p-6 flex justify-between items-center border-b border-purple-500/20">
                  <h3 className="text-xl md:text-3xl font-bold">📱 How to Use AshPay</h3>
                  <button onClick={() => setShowModal(false)} className="text-2xl hover:text-purple-400 transition">✕</button>
                </div>
                
                <div className="p-4 md:p-8 space-y-6 md:space-y-8">
                  
                  {/* Step 1 */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 hover:border-purple-500/50 transition-all">
                    <h4 className="text-lg md:text-2xl font-bold mb-3 md:mb-4 flex items-center gap-2">
                      <span className="bg-purple-500 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-white font-bold">1</span>
                      Download & Install
                    </h4>
                    <p className="text-gray-300 mb-4 text-sm md:text-base">Download the AshPay app from the link below and install it on your Android device.</p>
                    <div className="aspect-video bg-black/50 rounded-xl flex items-center justify-center border border-white/10 overflow-hidden">
                      <video width="100%" height="100%" controls className="rounded-xl">
                        <source src="" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Add your MP4 video by replacing the src attribute above</p>
                  </div>

                  {/* Step 2 */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 hover:border-purple-500/50 transition-all">
                    <h4 className="text-lg md:text-2xl font-bold mb-3 md:mb-4 flex items-center gap-2">
                      <span className="bg-purple-500 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-white font-bold">2</span>
                      Sign Up & Verify
                    </h4>
                    <p className="text-gray-300 mb-4 text-sm md:text-base">Create your account with your phone number and complete the KYC verification process.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <img src="" alt="Screenshot 1" className="w-full rounded-xl border border-white/10 object-cover" />
                      <img src="" alt="Screenshot 2" className="w-full rounded-xl border border-white/10 object-cover" />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Replace src with your image URLs</p>
                  </div>

                  {/* Step 3 */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 hover:border-purple-500/50 transition-all">
                    <h4 className="text-lg md:text-2xl font-bold mb-3 md:mb-4 flex items-center gap-2">
                      <span className="bg-purple-500 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-white font-bold">3</span>
                      Add Payment Method
                    </h4>
                    <p className="text-gray-300 mb-4 text-sm md:text-base">Link your bank account to send and receive money instantly.</p>
                    <div className="aspect-video bg-black/50 rounded-xl flex items-center justify-center border border-white/10 overflow-hidden">
                      <video width="100%" height="100%" controls className="rounded-xl">
                        <source src="" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Add your MP4 video by replacing the src attribute above</p>
                  </div>

                  {/* Step 4 */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 hover:border-purple-500/50 transition-all">
                    <h4 className="text-lg md:text-2xl font-bold mb-3 md:mb-4 flex items-center gap-2">
                      <span className="bg-purple-500 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-white font-bold">4</span>
                      Start Earning
                    </h4>
                    <p className="text-gray-300 mb-4 text-sm md:text-base">Make transactions and earn rewards. Share your referral code to earn even more!</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <img src="" alt="Earn" className="w-full aspect-square rounded-xl border border-white/10 object-cover" />
                      <img src="" alt="Rewards" className="w-full aspect-square rounded-xl border border-white/10 object-cover" />
                      <img src="" alt="Grow" className="w-full aspect-square rounded-xl border border-white/10 object-cover" />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Replace src with your image URLs</p>
                  </div>

                  <button onClick={() => setShowModal(false)} className="w-full py-3 md:py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-bold hover:shadow-lg transition-all">
                    Got it! Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-white/10 py-8 md:py-12 px-4">
        <div className="max-w-6xl mx-auto text-center text-gray-400 text-xs md:text-base">
          <p>© 2024 AshPay. All rights reserved.</p>
          <p className="mt-2">Fast. Secure. Rewarding. 🚀</p>
        </div>
      </footer>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}