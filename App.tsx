
import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import ProductCard from './components/ProductCard.tsx';
import LightingAssistant from './components/LightingAssistant.tsx';
import { Product } from './types.ts';

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'LED PAR 조명',
    description: '고휘도 RGBW LED를 탑재하여 선명한 색감과 강력한 광량을 자랑합니다. IP65 등급 방수로 야외 설치도 안심하고 진행하세요.',
    imageUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800',
    category: 'LED Series'
  },
  {
    id: '2',
    name: '무빙 헤드 라이트',
    description: '초고속 팬/틸트 기능과 150W 고출력 LED로 화려한 무대 효과를 선사합니다. 정밀한 줌 렌즈와 프리즘 효과가 포함되어 있습니다.',
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800',
    category: 'Moving Head'
  },
  {
    id: '3',
    name: 'RGB 레이저 프로젝터',
    description: '풀 컬러 애니메이션 레이저로 텍스트와 로고 투사가 가능합니다. ILDA 제어를 통해 전문가 수준의 레이저 쇼를 구현하세요.',
    imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800',
    category: 'Laser'
  },
  {
    id: '4',
    name: '멀티 빔 조명',
    description: '수십 개의 빔이 동시에 출력되어 공간을 가득 채우는 박진감 넘치는 연출이 가능합니다. 사운드 연동 모드로 음악에 맞춰 춤춥니다.',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800',
    category: 'Effect'
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />

        {/* Products Section */}
        <section id="products" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">주요 제품 라인업</h2>
              <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
              <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
                신일특수조명은 검증된 내구성과 독보적인 성능의 프리미엄 조명만을 취급합니다. 
                모든 제품은 엄격한 품질 관리를 거쳐 출고됩니다.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PRODUCTS.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <button className="px-10 py-4 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-full font-bold transition-all inline-flex items-center gap-2">
                전체 카탈로그 다운로드 (PDF)
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-gray-50 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 relative">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                <img 
                  src="https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=800" 
                  alt="신일특수조명 사무실" 
                  className="rounded-3xl shadow-2xl relative z-10"
                />
                <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-8 rounded-2xl shadow-xl z-20">
                  <span className="block text-4xl font-bold">20+</span>
                  <span className="text-sm">Years of Experience</span>
                </div>
              </div>
              
              <div className="lg:w-1/2">
                <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Since 2004</span>
                <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
                  빛으로 공간의 가치를 <br />새롭게 재정의합니다
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  신일특수조명은 서울 청계천의 중심에서 20여 년간 특수조명이라는 외길을 걸어왔습니다. 
                  우리는 단순한 조명 기구가 아닌, 감동과 몰입을 만들어내는 도구를 제공합니다.
                </p>
                <div className="space-y-4">
                  {[
                    '고객 맞춤형 조명 설계 및 컨설팅',
                    '전국 단위 빠른 배송 및 설치 지원',
                    '사후 관리를 보장하는 1:1 전담 AS',
                    '최신 트렌드를 반영한 스마트 조명 솔루션'
                  ].map((text, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                      </div>
                      <span className="text-gray-700 font-medium">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Contact Section */}
        <section id="contact" className="py-24 bg-blue-600">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">성공적인 이벤트를 위한 빛의 파트너</h2>
            <p className="text-blue-100 text-xl mb-12 max-w-2xl mx-auto">
              공연장, 전시장, 클럽 등 모든 상업 공간에 최적화된 조명 솔루션을 지금 바로 상담받으세요.
            </p>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl max-w-3xl mx-auto border border-white/20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <span className="font-bold">02-1234-5678</span>
                  <span className="text-sm text-blue-200">고객센터</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <span className="font-bold">서울시 중구 청계천로</span>
                  <span className="text-sm text-blue-200">본사 및 전시장</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <span className="font-bold">info@sisl.co.kr</span>
                  <span className="text-sm text-blue-200">이메일 문의</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">S</div>
              <span className="text-white font-bold tracking-tight">신일특수조명</span>
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">이용약관</a>
              <a href="#" className="hover:text-white transition-colors font-bold">개인정보처리방침</a>
              <a href="#" className="hover:text-white transition-colors">제품지원</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-900 text-center text-xs">
            <p>© 2026 Shinil Special Lighting. All rights reserved.</p>
            <p className="mt-2">사업자등록번호: 123-45-67890 | 대표자: 홍길동</p>
          </div>
        </div>
      </footer>

      {/* AI Assistant Button */}
      <LightingAssistant />
    </div>
  );
};

export default App;
