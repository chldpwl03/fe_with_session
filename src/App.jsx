import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import axios from 'axios'
import SignUp from './pages/SignUp.jsx'
import Login from './pages/Login.jsx'
import SignupSuccess from './pages/SignupSuccess.jsx'
import Welcome from './pages/Welcome.jsx'

import './App.css'

function App() {

  function Home() {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [nickName, setNickName] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      // 세션 API를 호출하여 로그인 상태 확인
      const checkSession = async () => {
        try {
          const response = await axios.get('/api/user/session');
          console.log('세션 정보:', response.data);
          
          // 응답 구조: { status: "success", message: "로그인 사용자", data: { id, email, nick_name } }
          if (response.data?.status === 'success' && response.data?.data?.nick_name) {
            const userNickName = response.data.data.nick_name;
            setIsLoggedIn(true);
            setNickName(userNickName);
          } else {
            setIsLoggedIn(false);
            setNickName('');
          }
        } catch (error) {
          // 세션이 없거나 만료된 경우
          console.log('세션 없음:', error);
          setIsLoggedIn(false);
          setNickName('');
        } finally {
          setIsLoading(false);
        }
      };

      checkSession();
    }, []);

    const handleLogout = async () => {
      try {
        // 로그아웃 API 호출 (필요한 경우)
        // await axios.post('/api/user/logout');
        
        // 상태 초기화
        setIsLoggedIn(false);
        setNickName('');
        navigate('/');
      } catch (error) {
        console.error('로그아웃 실패:', error);
        // 에러가 발생해도 상태는 초기화
        setIsLoggedIn(false);
        setNickName('');
        navigate('/');
      }
    };

    // 로딩 중일 때
    if (isLoading) {
      return (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <p>로딩 중...</p>
        </div>
      );
    }

    return (
      <>
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          {isLoggedIn ? (
            <>
              <h1>{nickName}님 환영합니다!</h1>
              <p>로그인된 상태입니다.</p>
              <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button 
                  onClick={handleLogout}
                  style={{ 
                    padding: '0.75rem 1.5rem', 
                    fontSize: '1rem', 
                    cursor: 'pointer',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px'
                  }}
                >
                  로그아웃
                </button>
                <button 
                  onClick={() => navigate('/signup')}
                  style={{ 
                    padding: '0.75rem 1.5rem', 
                    fontSize: '1rem', 
                    cursor: 'pointer',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px'
                  }}
                >
                  회원가입
                </button>
              </div>
            </>
          ) : (
            <>
              <h1>환영합니다!</h1>
              <p>로그인하거나 회원가입을 진행해주세요.</p>
              <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button 
                  onClick={() => navigate('/login')}
                  style={{ 
                    padding: '0.75rem 1.5rem', 
                    fontSize: '1rem', 
                    cursor: 'pointer',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px'
                  }}
                >
                  로그인
                </button>
                <button 
                  onClick={() => navigate('/signup')}
                  style={{ 
                    padding: '0.75rem 1.5rem', 
                    fontSize: '1rem', 
                    cursor: 'pointer',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px'
                  }}
                >
                  회원가입
                </button>
              </div>
            </>
          )}
        </div>
      </>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup-success" element={<SignupSuccess />} />
      <Route path="/welcome" element={<Welcome />} />
    </Routes>
  );
}

export default App;
