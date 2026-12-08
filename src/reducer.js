const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const dayAfterTomorrow = new Date(tomorrow);
dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);

const formatDate = date => {
  const year = date.getFullYear();
  const month = (`0${date.getMonth() + 1}`).slice(-2);
  const day = (`0${date.getDate()}`).slice(-2);
  return `${year}-${month}-${day}`;
};

const initialState = {
  rides: [
    {
      id: 'sample-1',
      name: 'Alex',
      from: 'Prishtina',
      to: 'Peja',
      seats: 2,
      description: 'A comfortable ride with room for two passengers.',
      date: formatDate(tomorrow),
    },
    {
      id: 'sample-2',
      name: 'Sam',
      from: 'Prizren',
      to: 'Prishtina',
      seats: 3,
      description: 'Leaving in the morning. One stop along the way.',
      date: formatDate(dayAfterTomorrow),
    },
  ],
  notifications: [],
};

const dataReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_RIDE':
      return {
        ...state,
        rides: [action.payload, ...state.rides],
      };
    case 'JOIN_RIDE': {
      const ride = state.rides.find(item => item.id === action.payload);
      if (!ride || ride.seats <= 0) {
        return state;
      }

      return {
        ...state,
        rides: state.rides.map(item =>
          item.id === action.payload
            ? { ...item, seats: item.seats - 1 }
            : item
        ),
        notifications: [
          `You joined ${ride.name}'s ride from ${ride.from} to ${ride.to}.`,
          ...state.notifications,
        ],
      };
    }
    default:
      return state;
  }
};

export const addRide = ride => ({ type: 'ADD_RIDE', payload: ride });
export const joinRide = rideId => ({ type: 'JOIN_RIDE', payload: rideId });

export default dataReducer;