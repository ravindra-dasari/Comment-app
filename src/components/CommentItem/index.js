import {formatDistanceToNow} from 'date-fns'
import './index.css'

const ListItems = props => {
  const {commentDetails, togglelike, deletecomment} = props
  const {id, name, comment, isLiked, date, initialClassName} = commentDetails

  const likeImgUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  const onDeleted = () => {
    deletecomment(id)
  }

  const onLiked = () => {
    togglelike(id)
  }

  return (
    <li className="item-container">
      <div className="profile">
        <div className={`profile-logo ${initialClassName}`}>
          {name[0].toUpperCase()}
        </div>
        <div className="profile-container">
          <div className="name-container">
            <p className="profiler-name">{name}</p>
            <p className="time">{formatDistanceToNow(date)} ago</p>
          </div>
          <div className="description-container">
            <p className="description">{comment}</p>
          </div>
        </div>
      </div>

      <div className="btns">
        <div>
          <button type="button" className="like-btn" onClick={onLiked}>
            <img src={likeImgUrl} alt="like" className="like-logo" />
            <p className={isLiked ? 'btn-name active' : 'btn-name'}>Like</p>
          </button>
        </div>
        <div>
          <button
            className="delete-btn"
            type="button"
            onClick={onDeleted}
            data-testid="delete"
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
              alt="delete"
              className="delete-logo"
            />
          </button>
        </div>
      </div>
    </li>
  )
}
export default ListItems
