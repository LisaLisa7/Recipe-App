import { Injectable } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import { vfs } from 'pdfmake/build/vfs_fonts';
import { TDocumentDefinitions } from 'pdfmake/interfaces';
import { ShoppingItem } from '../interfaces/shoppingItem';
import html2canvas from 'html2canvas';
import { Recipe } from '../interfaces/recipe';

pdfMake.vfs = vfs;

@Injectable({
  providedIn: 'root'
})
export class PdfExportService {

  constructor() { }


  exportShoppingList(list : ShoppingItem[]){
    try{
      const fieldNames = Object.keys(list[0]);
      const fieldValues = list.map(entry => Object.values(entry));

      const numColumns = fieldNames.length;
      const columnWidths = Array(numColumns).fill('*');
      console.log("!!!!!!");
      console.log(columnWidths);

      let currentDate = new Date().toDateString();

      const docDefinition : TDocumentDefinitions ={
        content :[
          {text: currentDate},
          {text:"Shopping List", style :'header'},
          {
              layout: 'lightHorizontalLines',
              table: {

                headerRows : 1,
                widths : columnWidths,
                body : [
                  fieldNames.map(fieldName => ({
                    text: fieldName,
                    style : 'tableHeader'})),
                  
                  ...fieldValues.map( entryValues =>
                                      entryValues.map(value => ({text : String(value),
                                                                style: 'items'
                                                                })
                                    ))
                                      
                ]
                },
            
          }
        ],
        styles : {
          tableHeader: {
              bold: true,
              alignment: 'center'
          },
          header: {
            fontSize: 18,
            bold: true,
            alignment: 'center',
            margin: [0, 20, 0, 20] as
            [number, number, number, number]
              // [stg, sus, dreapta, jos]
          },
          items:{
            alignment: 'center'
          }
        },
      };

      pdfMake.createPdf(docDefinition).download("shopping-list.pdf");
  }
  catch(err){
    console.log(err);
  }


  }

  async exportRecipePage(elementId: string,recipe:Recipe){

    
    const element = document.getElementById(elementId);
    if (!element) {
      console.error(`Element with ID '${elementId}' not found.`);
      return;
    }

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true
    });

    const imageData = canvas.toDataURL('image/png');
    

    if(recipe){

      console.log(recipe.ingredients);

      const docDefinition = {
        content: [
          {
            text: recipe.title,
            style: 'header'
            
          },
          {
            image: imageData,
            width: 500,
            alignment: 'center' as 'center'
          },
          { 
            text: 'Ingredients:',
            style: 'subheader' 
          },
          {
            ul: recipe.ingredients.map(i => i.toString()),   // altfel modifica Recipe-ul
            style : 'list'
          },
          {
            text: 'Steps:',
            style: 'subheader' 
          },
          {
            ol: recipe.instructions.map(i => i.toString()),
            style : 'list'
          }
          
        ],
        styles: {
          tableHeader: {
                bold: true,
                alignment: 'center' as 'center'
            },
          header: {
            fontSize: 18,
            bold: true,
            alignment: 'center' as 'center',
            margin: [0, 0 , 0, 20] as
            [number, number, number, number]
              // [stg, sus, dreapta, jos]
          },
          subheader: {
            fontSize: 15,
            bold: true,
            margin: [0, 20, 0, 5] as
            [number, number, number, number]
          },
          /*
          list : {
            margin: [0,20,0,20] as [number,number,number,number]
          }
          
          */
          

        }
      };
      pdfMake.createPdf(docDefinition).download(recipe.title);
    }  
    else
    {
      console.log("No recipe");
    }
    
  }
}
