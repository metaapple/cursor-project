import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getPost, deletePost } from '../api/boardApi'
import './PostDetail.css'

function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPost()
  }, [id])

  const fetchPost = async () => {
    try {
      setLoading(true)
      const data = await getPost(id)
      setPost(data)
    } catch (error) {
      console.error('게시글 조회 실패:', error)
      alert('게시글을 불러오는데 실패했습니다.')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return
    }

    try {
      await deletePost(id)
      alert('게시글이 삭제되었습니다.')
      navigate('/')
    } catch (error) {
      console.error('게시글 삭제 실패:', error)
      alert('게시글 삭제에 실패했습니다.')
    }
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  if (!post) {
    return <div className="error">게시글을 찾을 수 없습니다.</div>
  }

  return (
    <div className="post-detail">
      <div className="post-detail-header">
        <Link to="/" className="btn btn-secondary">
          목록으로
        </Link>
        <div className="post-detail-actions">
          <Link to={`/posts/${id}/edit`} className="btn btn-primary">
            수정
          </Link>
          <button className="btn btn-danger" onClick={handleDelete}>
            삭제
          </button>
        </div>
      </div>

      <div className="card">
        <h1 className="post-title">{post.title}</h1>
        <div className="post-meta">
          <span>작성자: {post.author}</span>
          <span>작성일: {new Date(post.created_at).toLocaleString('ko-KR')}</span>
          {post.updated_at !== post.created_at && (
            <span>수정일: {new Date(post.updated_at).toLocaleString('ko-KR')}</span>
          )}
        </div>
        <div className="post-content">
          {post.content.split('\n').map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PostDetail

