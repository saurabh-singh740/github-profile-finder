// function orderfood(){
//     return new Promise (function (res,rej){
//         setTimeout(function(){
//             let chance=Math.random()<0.7;
//             if(chance)
//                 res();
//             else{
//                 rej();
//             }

//         },2000)
//     })

// }
// orderfood().then(function(){
//     console.log("food delivered");
    
// })
// .catch(function(){
//     console.log("delivery failed");
    
// })









// function getuser(){
//     return new Promise(function(res,rej){
//         res({id:1,name:"saurabh"})
//     })
// }
// function getpost(userId){
//     return new Promise(function(res,rej){
//         res(["Title 1","Title 2"])
//     }
// )}
// function getcomments(postid){
//     return new Promise(function(res,rej){
//         res(["just wow","Amazing content"])
//     })

// }
// getuser().then(function(data){
//     console.log(data);
//     return getpost(data.id)
    
// })
// .then(function(titles){
//     return getcomments("sbdhdbjshn")
//     console.log(titles)
// })
// .then(function(cmts){
//     console.log(cmts)

// })
// .finally(function(){
//     console.log("all data fetched")
// })







// function fakeapicall(endpoints){
//     const data={

//      users:["ram","shivam","shobhit"],
//      posts:["doing good",'keep working hard','always be happy'],
//     };


//     let delay=Math.random()*2000+1000;
//     return new Promise(function(res,rej){
//         setTimeout(function(){
//             res();
//             console.log(data[endpoints]);
            

//         },delay)
//     })

// }
// fakeapicall(posts).then(function(){
//     console.log(posts)
// })

// fakeapicall(users).then(function(){
//     console.log(users)
// })