import React from 'react'

const Student = (props) => {
  return (
    <div className='student'>
        <table>
            <tr>
                <th>Name</th>
                <td>{props.name}</td>
            </tr>
            <tr>
                <th>Age</th>
                <td>{props.age}</td>
            </tr>
            <tr>
                <th>IsMarried</th>
                <td>{props.isMarried ? "Yes" : "No"}</td>
            </tr>
        </table>
    </div>
  )
}

export default Student