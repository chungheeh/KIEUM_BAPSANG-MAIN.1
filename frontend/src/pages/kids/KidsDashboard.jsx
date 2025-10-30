import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * KidsDashboard
 * 키즈 모드의 메인 대시보드
 * 5가지 영양소를 나타내는 5그루의 나무가 있는 '나의 성장 정원'
 */
const KidsDashboard = () => {
  const navigate = useNavigate();

  // 5가지 주요 영양소와 나무 데이터
  const trees = [
    {
      id: 1,
      name: '에너지 나무',
      nutrient: '탄수화물',
      emoji: '🌳',
      color: 'bg-green-500',
      growth: 0, // 0-100 (성장 퍼센트)
    },
    {
      id: 2,
      name: '튼튼 나무',
      nutrient: '단백질',
      emoji: '🌲',
      color: 'bg-blue-500',
      growth: 0,
    },
    {
      id: 3,
      name: '방패 나무',
      nutrient: '지방',
      emoji: '🌴',
      color: 'bg-yellow-500',
      growth: 0,
    },
    {
      id: 4,
      name: '반짝 나무',
      nutrient: '비타민',
      emoji: '🎄',
      color: 'bg-purple-500',
      growth: 0,
    },
    {
      id: 5,
      name: '건강 나무',
      nutrient: '미네랄',
      emoji: '🌺',
      color: 'bg-pink-500',
      growth: 0,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-green-50 to-yellow-50 p-6">
      {/* 헤더 */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          🌱 나의 성장 정원 🌱
        </h1>
        <p className="text-lg text-gray-600">
          건강한 식사로 나무를 키워보세요!
        </p>
      </div>

      {/* 정원 (5그루의 나무) */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {trees.map((tree) => (
            <div
              key={tree.id}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
            >
              {/* 나무 이모지 */}
              <div className="text-6xl mb-4 text-center opacity-30">
                {tree.emoji}
              </div>

              {/* 성장 바 */}
              <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                <div
                  className={`${tree.color} h-3 rounded-full transition-all duration-500`}
                  style={{ width: `${tree.growth}%` }}
                />
              </div>

              {/* 나무 정보 */}
              <div className="text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  {tree.name}
                </h3>
                <p className="text-sm text-gray-500">{tree.nutrient}</p>
                <p className="text-xs text-gray-400 mt-2">
                  {tree.growth}% 성장
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 안내 메시지 */}
      <div className="max-w-2xl mx-auto bg-white rounded-xl p-6 shadow-md text-center">
        <div className="text-5xl mb-4">📸</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          첫 식사를 기록해보세요!
        </h2>
        <p className="text-gray-600 mb-6">
          오늘 먹은 음식의 영양성분표를 사진으로 찍으면
          <br />
          나무들이 쑥쑥 자라나요!
        </p>
        <button
          onClick={() => navigate('/kids/meals/add')}
          className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          🍽️ 식사 기록하기
        </button>
      </div>

      {/* 하단 통계 카드 */}
      <div className="max-w-4xl mx-auto mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <div className="text-3xl mb-2">🏆</div>
          <p className="text-sm text-gray-500">획득한 배지</p>
          <p className="text-2xl font-bold text-gray-800">0개</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <div className="text-3xl mb-2">🐶</div>
          <p className="text-sm text-gray-500">동물 친구</p>
          <p className="text-2xl font-bold text-gray-800">0마리</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <div className="text-3xl mb-2">📅</div>
          <p className="text-sm text-gray-500">연속 기록</p>
          <p className="text-2xl font-bold text-gray-800">0일</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <div className="text-3xl mb-2">⭐</div>
          <p className="text-sm text-gray-500">레벨</p>
          <p className="text-2xl font-bold text-gray-800">1</p>
        </div>
      </div>
    </div>
  );
};

export default KidsDashboard;
