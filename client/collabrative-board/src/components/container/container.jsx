import { Component } from 'react';
import Canvas from '../canvas/canvas';
import './style.css'
class Container extends Component {
       
        constructor(props) {
            super(props);

            this.state = {
                color: "Black",
                size: "5"
            };
        }
        
        changeColor(event) {
            this.setState({color: event.target.value});
        }  

        changeSize(event) {
            this.setState({size: event.target.value});
        }
        render() {
            return (
                <div className="container">
                    <div className="tools">
                    <div className="color-pick">
                        Select Brush Color: &nbsp;
                        <input type="color" value={this.state.color} onChange={this.changeColor.bind(this)}/>
                    </div>
                    <div className="brushSize">
                        Select Brush Size: &nbsp;
                        <select value={this.state.size} onChange={this.changeSize.bind(this)}>
                            <option >5</option>
                            <option >10</option>
                            <option >15</option>
                            <option >20</option>
                            <option >25</option>
                            <option >30</option>
                        </select>
                    </div>
                    </div>
                    <div className="canvas">
                        <Canvas color={this.state.color} size={this.state.size}></Canvas>
                    </div>
                </div>
            );
        }
}

export default Container;