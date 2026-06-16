const Contact = () => {
    return(
        <div>
            <h1 className="text-3xl font-bold m-4 p-4">Contact us </h1>
            <div>
                 <form className="flex justify-center">
                    <input type="text" placeholder="Name" className="border border-b-2 m-4 p-2"></input>
                    <input type="text" placeholder="Phone" className="border border-b-2 m-4 p-2"></input>
                    <input type="text" placeholder="Message..." className="border border-b-2 m-4 p-2 w-3/6"></input>
                 </form>
                 <div className="flex justify-center ">
                 <button className="border border-b-2 m-4 p-1 flex text-center bg-gray-200">Submit</button>
                 </div>
            </div>
        </div>
    )
}
export default Contact;