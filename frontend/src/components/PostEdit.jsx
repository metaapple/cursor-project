import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getPost, updatePost } from '../api/boardApi'
import './PostForm.css'

function PostEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  })
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    fetchPost()
  }, [id])

  const fetchPost = async () => {
    try {
      setFetching(true)
      const data = await getPost(id)
      setFormData({
        title: data.title,
        content: data.content
      })
    } catch (error) {
      console.error('게시글 조회 실패:', error)
      alert('게시글을 불러오는데 실패했습니다.')
      navigate('/')
    } finally {
      setFetching(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('제목과 내용을 입력해주세요.')
      return
    }

    try {
      setLoading(true)
      await updatePost(id, formData)
      alert('게시글이 수정되었습니다.')
      navigate(`/posts/${id}`)
    } catch (error) {
      console.error('게시글 수정 실패:', error)
      alert('게시글 수정에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div className="post-form">
      <div className="post-form-header">
        <h2>게시글 수정</h2>
        <Link to={`/posts/${id}`} className="btn btn-secondary">
          취소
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
            {loading ? '수정 중...' : '수정하기'}
          </button>
          <Link to={`/posts/${id}`} className="btn btn-secondary">
            취소
          </Link>
        </div>
      </form>
    </div>
  )
}

export default PostEdit

