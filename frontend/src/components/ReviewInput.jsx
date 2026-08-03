export default function ReviewInput({

    reviews,
    setReviews

}) {

    return (

        <div>

            <h3>
                Customer Reviews
            </h3>

            <textarea

                value={reviews}

                onChange={(e)=>
                    setReviews(e.target.value)
                }

                placeholder={`Enter one review per line...

Amazing food

Delivery was late

Price is expensive

Staff was friendly
`}

            />

        </div>
    );

}