import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {Link} from 'react-router-dom'
import DishList from '../components/DishList.jsx'
import {saveRestaurant, selectIsSaving} from '../features/restaurantsSlice.js'

const RestaurantDetailsEdit = ({restaurant, onDone}) => {
  const dispatch = useDispatch()
  const isSaving = useSelector((state) => selectIsSaving(state, restaurant.id))
  const [address, setAddress] = useState(restaurant.address || '')
  const [review, setReview] = useState(restaurant.review || '')
  const [dishes, setDishes] = useState(restaurant.dishToTry)

  const changes = {address: address.trim(), review: review.trim(), dishToTry: dishes}
  const hasChanges = changes.address !== (restaurant.address || '') ||
    changes.review !== (restaurant.review || '') || dishes !== restaurant.dishToTry

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!hasChanges || isSaving) return

    const result = await dispatch(saveRestaurant({id: restaurant.id, changes}))
    if (result.type === saveRestaurant.fulfilled.type) onDone()
  }

  return (
    <>
      <form id="details-edit-form" className="details-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Address</span>
          <input value={address} onChange={(event) => setAddress(event.target.value)} disabled={isSaving} />
        </label>
        <label className="field">
          <span>Short review</span>
          <textarea rows="3" value={review} onChange={(event) => setReview(event.target.value)} disabled={isSaving} />
        </label>
      </form>
      <DishList savedDishes={dishes} isSaving={isSaving} onChange={(updated) => {
        setDishes(updated)
        return true
      }} />
      <div className="edit-actions details-actions">
        <button className="primary-button" type="submit" form="details-edit-form" disabled={!hasChanges || isSaving}>
          {isSaving ? 'Saving...' : 'Save changes'}
        </button>
        <button type="button" className="text-button" onClick={onDone} disabled={isSaving}>Cancel</button>
      </div>
    </>
  )
}

const RestaurantDetails = ({restaurant}) => {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <section className="panel" aria-labelledby="details-heading">
      <Link className="back-link" to="/">← Back to My List</Link>
      <div className="details-heading">
        <div>
          <h2 id="details-heading">{restaurant.name}</h2>
          <p>{restaurant.area || 'Area not set'} · {restaurant.visited ? 'Visited' : 'To try'}</p>
        </div>
        {!isEditing && <button type="button" className="primary-button" onClick={() => setIsEditing(true)}>Edit</button>}
      </div>

      {isEditing ? (
        <RestaurantDetailsEdit restaurant={restaurant} onDone={() => setIsEditing(false)} />
      ) : (
        <div className="details-read">
          <div>
            <h3>Address</h3>
            <p>{restaurant.address || 'Address not added'}</p>
          </div>
          <DishList savedDishes={restaurant.dishToTry} />
          <div>
            <h3>Review</h3>
            <p>{restaurant.review || 'No review yet.'}</p>
          </div>
        </div>
      )}
    </section>
  )
}

export default RestaurantDetails
