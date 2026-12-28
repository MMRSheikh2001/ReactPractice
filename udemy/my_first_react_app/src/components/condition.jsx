
export default function Condition({ hasMessage }) {



    return (
        <div>
            {hasMessage && (
                <div>
                    <h1>You have new message</h1>
                </div>
            )}

        </div>
    );
}