import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { createPost } from '../api/boardApi'
import './PostForm.css'

function PostCreate() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.content.trim() || !formData.author.trim()) {
      alert('모든 필드를 입력해주세요.')
      return
    }

    try {
      setLoading(true)
      await createPost(formData)
      alert('게시글이 작성되었습니다.')
      navigate('/')
    } catch (error) {
      console.error('게시글 작성 실패:', error)
      alert('게시글 작성에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="post-form">
      <div className="post-form-header">
        <h2>게시글 작성</h2>
        <Link to="/" className="btn btn-secondary">
          목록으로
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label htmlFor="title">제목</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">작성자</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">내용</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '작성 중...' : '작성하기'}
          </button>
          <Link to="/" className="btn btn-secondary">
            취소
          </Link>
        </div>
      </form>
    </div>
  )
}

export default PostCreate

