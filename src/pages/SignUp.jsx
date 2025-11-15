import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function SignUp() {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");  // ⬅ 실패 메시지 상태 추가

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    nick_name: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 패스워드 확인 검증
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg('패스워드가 일치하지 않습니다.'); // ⬅ alert 대신
      return;
    }

    try {
      const signupData = {
        email: formData.email,
        password: formData.password,
        nick_name: formData.nick_name
      };
      
      const response = await axios.post('/api/user/signup', signupData);

      console.log('회원가입 성공:', response.data);

      // 회원가입 성공 → 성공 페이지로 이동
      navigate('/signup-success');

    } catch (error) {
      console.error('회원가입 실패:', error);

      if (error.response) {
        // 서버에서 에러 응답
        setErrorMsg(error.response.data?.message || "회원가입에 실패했습니다.");
      } else if (error.request) {
        setErrorMsg("서버에 연결할 수 없습니다. 다시 시도해주세요.");
      } else {
        setErrorMsg(`오류 발생: ${error.message}`);
      }
    }
  };

  return (
    <div style={{ 
      maxWidth: '400px', 
      margin: '2rem auto', 
      padding: '2rem',
      border: '1px solid #ddd',
      borderRadius: '8px'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>회원가입</h2>

      <form onSubmit={handleSubmit}>
        {/* 입력 폼들 동일 */}
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            사용자 이름
          </label>
          <input
            type="text"
            name="nick_name"
            value={formData.nick_name}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '1rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
            placeholder="사용자 이름을 입력하세요"
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            이메일
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '1rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
            placeholder="이메일을 입력하세요"
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            패스워드
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '1rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
            placeholder="패스워드를 입력하세요"
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            패스워드 확인
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '1rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
            placeholder="패스워드를 다시 입력하세요"
          />
        </div>

        {/* 실패 메시지 표시 영역 */}
        {errorMsg && (
          <div style={{ color: 'red', marginBottom: '1rem', fontWeight: 'bold' }}>
            {errorMsg}
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            type="submit"
            style={{
              flex: 1,
              padding: '0.75rem',
              fontSize: '1rem',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            회원가입
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            style={{
              flex: 1,
              padding: '0.75rem',
              fontSize: '1rem',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            취소
          </button>
        </div>
      </form>
    </div>
  );
}

export default SignUp
