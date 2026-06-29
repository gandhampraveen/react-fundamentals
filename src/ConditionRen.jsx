export const ConditionRen =({name,isOnline,hideOffline}) => {
    if (hideOffline && isOnline) {
        return null;
    }
        return (
            <div>
                <h3>{name}</h3>
                <span>{isOnline ?"online" : "offline"}</span>
                <p>{isOnline ? "available for chat" : "Not available"}</p>
                {isOnline ?(
                    <button>submit</button>
                ):(
                    <small>check</small>
                )}
                

            </div>
        );
    };
   