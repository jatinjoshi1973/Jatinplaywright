import{Page,expect,test} from '@playwright/test';
import fs from "fs"; //file system module
import {parse} from "csv-parse/sync"; //csv-parse module to parse the csv file

const path ='E:/Q-spiders-JS/Jatinplaywright/testdata/data.csv'; //path of csv file
const connect =fs.readFileSync(path,{encoding:'utf-8'}); //connecting the csv file to the test file
//read data all data from csv file 
const data2=parse(connect,{columns:true,
                           skip_empty_lines:true,
                           trim:true});

for (const data of data2 as {email:string;password:string;validity:string}[]){
    const {email,password,validity} = data;

    test.only(`multiple test with ${email} and ${password}`, async({page})=>{
     await page.goto('https://demowebshop.tricentis.com/');
           await page.getByRole('link', { name: 'Log in' }).click(); 
           await page.getByRole('textbox', { name: 'Email:' }).fill(email);
           await page.getByLabel('Password:').fill(password);
           await page.locator('input.button-1.login-button').click();
           if (validity=='valid'){
            await expect(page,"with valid credntials login is not successful").toHaveURL('https://demowebshop.tricentis.com/')
           }
           else{
            await expect(page,"with valid credntials login is successful").not.toHaveURL('https://demowebshop.tricentis.com/')
           }
            await page.waitForTimeout(2000);
            
});
}
