import {test,expect} from '@playwright/test'
import { SignUp } from '../Pages/SignUpPage'
import testdata from '../Utils/SignUpTestData.json'

test('Verify SignUp functionality using valid new credentials',async({page})=>{

const susername=testdata.validsignupusername
const spassword=testdata.validsignuppassword
const sup=new SignUp(page)
await sup.navigateURL()
await sup.signUpCred(susername,spassword)
})

test('Verify SignUp functionality using invalid existing credentials',async({page})=>{

const susername=testdata.invalidsignupusername
const spassword=testdata.invalidsignuppassword
const sup=new SignUp(page)
await sup.navigateURL()
await sup.signUpCred(susername,spassword)
})

test('Verify Close action during signup',async({page})=>{

const susername=testdata.invalidsignupusername
const spassword=testdata.invalidsignuppassword
const sup=new SignUp(page)
await sup.navigateURL()
await sup.signUpClose(susername,spassword)

})

