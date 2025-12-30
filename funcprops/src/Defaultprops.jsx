import { Component } from 'react'
export default class Defaultprops extends Component{
    constructor(props){
        super(props);
    }
    static Defaultprops={
        email:"princebabu123!gmail.com",
        gender:"M"
    }
    render(){

        console.log(this.props);//{mobileno:7777777777,username:srinu_malli"}
    }

}
