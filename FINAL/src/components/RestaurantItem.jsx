import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {Link} from 'react-router-dom'
import DishList from './DishList.jsx'
import RestaurantEdit from './RestaurantEdit'
import {removeRestaurant, saveRestaurant, selectIsSaving} from '../features/restaurantsSlice.js'

const RestaurantItem = ({restaurant, todayOnly}) => {
  const dispatch = useDispatch()
  const isSaving = useSelector((state) => selectIsSaving(state, restaurant.id))
  const [showEdit, setShowEdit] = useState(false)
  const detailsPath = `/restaurants/${restaurant.id}`

  const handleSubmit = async (name, area) => {
    const result = await dispatch(saveRestaurant({id: restaurant.id, changes: {name, area}}))
    if (result.type === saveRestaurant.fulfilled.type) setShowEdit(false)
  }

  const saveDishes = async (dishToTry) => {
    const result = await dispatch(saveRestaurant({id: restaurant.id, changes: {dishToTry}}))
    return result.type === saveRestaurant.fulfilled.type
  }

  return (
    <li className="restaurant-row">
      <article className="restaurant-card" aria-label={restaurant.name} aria-busy={isSaving}>
        {showEdit ? (
          <RestaurantEdit
            restaurant={restaurant}
            onSubmit={handleSubmit}
            onCancel={() => setShowEdit(false)}
            isSaving={isSaving}
          />
        ) : (
          <div className="restaurant-card-top">
            <div className="restaurant-info">
              <span className="area-badge">{restaurant.area || 'Area not set'}</span>
              <h3><Link to={detailsPath}>{restaurant.name}</Link></h3>
              <p className="restaurant-address">{restaurant.address || 'Address not added'}</p>
              <label className="visit-label">
                <input
                  type="checkbox"
                  checked={Boolean(restaurant.visited)}
                  disabled={isSaving}
                  onChange={(event) => dispatch(saveRestaurant({
                    id: restaurant.id,
                    changes: {visited: event.target.checked},
                  }))}
                />
                <span>{restaurant.visited ? 'Visited' : 'Mark as visited'}</span>
              </label>
            </div>
            <button
              type="button"
              className={restaurant.shortlisted ? 'today-button in-today-list' : 'today-button'}
              disabled={isSaving}
              onClick={() => dispatch(saveRestaurant({
                id: restaurant.id,
                changes: {shortlisted: !restaurant.shortlisted},
              }))}
            >{restaurant.shortlisted ? 'Remove from Today’s List' : 'Add to Today’s List'}</button>
          </div>
        )}

        <DishList savedDishes={restaurant.dishToTry} onChange={saveDishes} isSaving={isSaving} />

        {!todayOnly && !showEdit && (
          <div className="row-actions">
            <button type="button" className="text-button" disabled={isSaving} onClick={() => setShowEdit(true)}>
              Edit name or area
            </button>
            <button
              type="button"
              className="text-button delete-button"
              disabled={isSaving}
              onClick={() => dispatch(removeRestaurant({id: restaurant.id}))}
            >Delete</button>
          </div>
        )}
      </article>
    </li>
  )
}

export default RestaurantItem
