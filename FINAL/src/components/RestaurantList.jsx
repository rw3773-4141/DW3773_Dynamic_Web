import RestaurantItem from './RestaurantItem'

const RestaurantList = ({restaurants, todayOnly}) => {
  return (
    <ul className="restaurant-list">
      {restaurants.map((restaurant) => (
        <RestaurantItem
          key={restaurant.id}
          restaurant={restaurant}
          todayOnly={todayOnly}
        />
      ))}
    </ul>
  )
}

export default RestaurantList
