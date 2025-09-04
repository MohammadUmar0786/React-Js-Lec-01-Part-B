/* Now in same way we can use react and ReactDOM which we have 
created manually with craeteElement & render fn  */
/* Now relised that why rohit bhaiya takes same obj 
and fn name when we are creating manually in leac 1 part 1 */

const element = React.createElement("h1",{},"Hello Coder Army",);
const root = document.getElementById('root');
//ReactDOM.render(element,root);

const Reactroot = ReactDOM.createRoot(root);
Reactroot.render(element);