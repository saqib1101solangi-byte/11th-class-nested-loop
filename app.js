// var selectCompany = ["ios", "Android", "TV", "Samsung"]

// document.write("<select>")

// for(var i=0;i<selectCompany.length;i++){
//     document.write("<option value="+selectCompany[i]+">"+selectCompany[i]+"</option>")
// }

// document.write("</select>")



// var smitCourses = [
//     ["Html","CSS","JS","REACT","REACT Native"],
//     ["GD","UI/UX","LOGO DESIGN"],
//     ["PYTHON","Ai","Data Science","Machine Learning"],
// ]
// document.write("Data is : "+smitCourses[0][3])
// document.write("2nd Data is : "+smitCourses[2][1])



// for(var i=0;i<smitCourses.length;i++){
//     document.write("Course List : " + (i+1)+ smitCourses[i]+"</br>")
//     for(var j=0;j<smitCourses[i].length;j++){
//         document.write("Module No : "+j +" Subject : "+smitCourses[i][j]+"</br>")
//     }
//     document.write("<hr/>")
// }











// var input = +prompt("Enter Course Number : ");
// var coursesName = []
// var moduleNamesLsit =[]

// //ARRA STORE COURSE NAME
// for (var i = 0; i < input; i++) {
//     var nameCourse = prompt("Enter Course Name ")
//     coursesName.push(nameCourse)
// }

// //COURSE NAME MA MODULE INSERT
// for(var j=0;j<coursesName.length;j++){
//     document.write("Course  name : "+coursesName[j]+"</BR>")
//     var moduleNo = prompt("Enter Module No of "+coursesName[j])
//      moduleNamesLsit[j] = []; 
//     for(var k=0;k<moduleNo;k++){
//         var moduleName = prompt("Enter Module Name : "+k+ " :")
//         moduleNamesLsit[j].push(moduleName)

//     }

// }

// // COURSE NAME OR COURSE MODULE SHOW
// for(var i=0;i<coursesName.length;i++){
//     document.write("<h1>Course Name : "+coursesName[i]+"</h1>")
//     document.write("<select>")
//     for(var j=0;j<moduleNamesLsit[i].length;j++){
//         document.write("<option>"+moduleNamesLsit[i][j]+"</option>")
//     }

//     document.write("</select>")
// }


// var shopName = ["Abc store","Pizza Store","Coffee Makers"]
// var ShopList = [
//     ["Burger","Pizza","Cold drink"], 
//     ["Small Pizza","Large Pizza","Medium Pizza"]
//     ["Black Coffee","Coffee"]
// ]

// for(var i=0;i<shopNames.length;i++){
//     document.write("Store Name  " +shopNames[i])
//     document.write("<table border='2'>")
//     for(var j=0;j<ShopList[i].length;j++){
//         document.write("<tr>")
//         document.write("<td>Item No "+(j+1)+"</td>")
//         document.write("<td>Value : "+ShopList[i][j]+"</td>")
//         document.write("</tr>")
//     }
//     document.write("</table>")

// }






















