

import {Welcome} from "./Welcome"
import {Products} from "./Products"
import {Greetings} from "./Greetings"
import { cardwrappper } from "./cardwrapper"
import { ConditionRen } from "./ConditionRen"
import { ProductList } from "./ProductList"
import { Alert } from "./Alert"
import { Newbutton } from "./Newbutton"
import {CustomButton} from "./CustomButton"
import {LoginCard} from "./LoginCard"
import {UserProfile} from "./UserProfile"
import {TodoList} from "./TodoList"
import {ShoppingCart} from "./ShoppingCart"
import {Counter} from "./Counter"
import {ShoppingCarts} from "./ShoppingCarts"
import {StopWatch} from "./StopWatch"


function App() {
  return (
    <div>
      <StopWatch/>
      <Counter/>
      <ShoppingCarts/>
    <TodoList/>
    <ShoppingCart/>
      <UserProfile/>
      <LoginCard/>
      <CustomButton/>
      <Alert> your file saved sucsessfully </Alert>
       <Newbutton/>
      <Alert type="error">your file saved sucsessfully </Alert>
      <ProductList />
      <h1>react course</h1>
      <cardwrapper title="user profile"/>
      <p>hi</p>
      <p>hello</p>
      <cardwrapper/>
      <ConditionRen name="praveen" isOnline={true} />
      <ConditionRen name="pravs" isOnline={false} hideOffline={true} />
     
      <Greetings name="HLOOO" message="Klo" />
      <Greetings name="HLOOO" message="Klo" />
      <Greetings name="HLOOO" message="Klo" />
      <Greetings/>
      
      <Products 
      title="gaming laptop"
      price={1299} 
      inStock={false}
      categories={["electronics","Gaming","hello"]}/>
      <Welcome name="sai"/>
      <Welcome name="naveen"/>
      <Welcome name="praveen"/>
    </div>
  );

  }


export default App;
