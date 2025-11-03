import React, { useState } from 'react'

const Counter = () => {
    const [goal, setGoal] = useState(0)

    const increaseGoal = () => {
        setGoal(goal+1)
    }

     const decreaseGoal = () => {
        setGoal(goal-1)
    }

    const resetGoal = () => {
        setGoal(0)
    }

  return (
    <div>
        <h1>goal : {goal}</h1>
        <button onMouseMove={increaseGoal}>Increase</button>
        <button onClick={resetGoal}>Reset</button>
        <button onClick={decreaseGoal}>Decrease</button>
    </div>
  )
}

export default Counter
