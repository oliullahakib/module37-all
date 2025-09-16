export default function UserInfo({user}) {
   return( <div className="card border-2 border-blue-300 mt-5 p-5 ">
            <div >
                <h2 className='font-bold'>Name:{user.name}</h2>
                <p>Email:{user.email}</p>
            </div>
            <div>
                <h2 className='font-bold'>Address:</h2>
                <p>street:{user.address.street}</p>
                <p>City: {user.address.city}</p>
            </div>
            <div>
                <h2 className='font-bold'>Company: </h2>
                <p>{user.company.name}</p>
            </div>
        </div>
        )
}