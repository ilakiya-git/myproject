import '../App.css'
import React, { useState, useEffect, useRef } from "react";
import Slider from 'react-input-slider';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';

import xbot from '../Models/xbot/xbot.glb';
import ybot from '../Models/ybot/ybot.glb';
import xbotPic from '../Models/xbot/xbot.png';
import ybotPic from '../Models/ybot/ybot.png';

import * as words from '../Animations/words';
import * as alphabets from '../Animations/alphabets';
import { defaultPose } from '../Animations/defaultPose';

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

function LearnSign() {
  const [bot, setBot] = useState(ybot);
  const [speed, setSpeed] = useState(0.1);
  const [pause, setPause] = useState(800);

  const componentRef = useRef({});
  const { current: ref } = componentRef;

  useEffect(() => {

    ref.flag = false;
    ref.pending = false;

    ref.animations = [];
    ref.characters = [];

    ref.scene = new THREE.Scene();
    ref.scene.background = null;

    const spotLight = new THREE.SpotLight(0xffffff, 2);
    spotLight.position.set(0, 5, 5);
    ref.scene.add(spotLight);

    const canvasContainer = document.getElementById("canvas");
    const containerWidth = canvasContainer && canvasContainer.clientWidth > 0 ? canvasContainer.clientWidth : (window.innerWidth > 768 ? window.innerWidth * 0.57 : window.innerWidth * 0.9);
    const containerHeight = Math.max(window.innerHeight - 70, 400);

    ref.camera = new THREE.PerspectiveCamera(
      30,
      containerWidth / containerHeight,
      0.1,
      1000
    )

    ref.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    ref.renderer.setSize(containerWidth, containerHeight);
    document.getElementById("canvas").innerHTML = "";
    document.getElementById("canvas").appendChild(ref.renderer.domElement);

    ref.camera.position.z = 1.6;
    ref.camera.position.y = 1.4;

    let loader = new GLTFLoader();
    loader.load(
      bot,
      (gltf) => {
        gltf.scene.traverse((child) => {
          if (child.type === 'SkinnedMesh') {
            child.frustumCulled = false;
          }
        });
        ref.avatar = gltf.scene;
        ref.scene.add(ref.avatar);
        defaultPose(ref);
      },
      (xhr) => {
        console.log(xhr);
      }
    );

    const handleResize = () => {
      const el = document.getElementById("canvas");
      if (!el || !ref.camera || !ref.renderer) return;
      const w = el.clientWidth;
      const h = Math.max(window.innerHeight - 70, 400);
      ref.camera.aspect = w / h;
      ref.camera.updateProjectionMatrix();
      ref.renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };

  }, [ref, bot]);

  ref.animate = () => {
    if (ref.animations.length === 0) {
      ref.pending = false;
      return;
    }
    requestAnimationFrame(ref.animate);
    if (ref.animations[0].length) {
      if (!ref.flag) {
        for (let i = 0; i < ref.animations[0].length;) {
          let [boneName, action, axis, limit, sign] = ref.animations[0][i]
          if (sign === "+" && ref.avatar.getObjectByName(boneName)[action][axis] < limit) {
            ref.avatar.getObjectByName(boneName)[action][axis] += speed;
            ref.avatar.getObjectByName(boneName)[action][axis] = Math.min(ref.avatar.getObjectByName(boneName)[action][axis], limit);
            i++;
          }
          else if (sign === "-" && ref.avatar.getObjectByName(boneName)[action][axis] > limit) {
            ref.avatar.getObjectByName(boneName)[action][axis] -= speed;
            ref.avatar.getObjectByName(boneName)[action][axis] = Math.max(ref.avatar.getObjectByName(boneName)[action][axis], limit);
            i++;
          }
          else {
            ref.animations[0].splice(i, 1);
          }
        }
      }
    }
    else {
      ref.flag = true;
      setTimeout(() => {
        ref.flag = false
      }, pause);
      ref.animations.shift();
    }
    ref.renderer.render(ref.scene, ref.camera);
  }

  let alphaButtons = [];
  for (let i = 0; i < 26; i++) {
    alphaButtons.push(
      <div className='col-md-3'>
        <button className='signs w-100' onClick={() => {
          if (ref.animations.length === 0) {
            alphabets[String.fromCharCode(i + 65)](ref);
          }
        }}>
          {String.fromCharCode(i + 65)}
        </button>
      </div>
    );
  }

  let wordButtons = [];
  for (let i = 0; i < words.wordList.length; i++) {
    wordButtons.push(
      <div className='col-md-4'>
        <button className='signs w-100' onClick={() => {
          if (ref.animations.length === 0) {
            words[words.wordList[i]](ref);
          }
        }}>
          {words.wordList[i]}
        </button>
      </div>
    );
  }

  let digitButtons = [];
  const digitMap = { '0': 'ZERO', '1': 'ONE', '2': 'TWO', '3': 'THREE_NUM', '4': 'FOUR', '5': 'FIVE', '6': 'SIX', '7': 'SEVEN', '8': 'EIGHT', '9': 'NINE' };
  Object.keys(digitMap).forEach((digit) => {
    digitButtons.push(
      <div className='col-md-3' key={digit}>
        <button className='signs w-100' onClick={() => {
          if (ref.animations.length === 0) {
            alphabets[digitMap[digit]](ref);
          }
        }}>
          {digit}
        </button>
      </div>
    );
  });

  return (
    <div className='container-fluid'>
      {/* Page Title */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card" style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '15px',
            marginTop: '20px'
          }}>
            <div className="card-body py-3">
              <h2 className="mb-0" style={{
                color: 'var(--text-primary)',
                fontWeight: '600',
                textAlign: 'center',
                fontSize: '1.8rem'
              }}>
                <i className="fa fa-graduation-cap me-3"></i>
                Learn American Sign Language
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className='row'>
        <div className='col-md-3'>
          <h1 className='heading'>
            Alphabets
          </h1>
          <div className='row'>
            {
              alphaButtons
            }
          </div>
          <h1 className='heading'>
            Words
          </h1>
          <div className='row'>
            {
              wordButtons
            }
          </div>
          <h1 className='heading'>
            Digits
          </h1>
          <div className='row'>
            {
              digitButtons
            }
          </div>
        </div>
        <div className='col-md-7'>
          <div id='canvas' />
        </div>
        <div className='col-md-2'>
          <p className='bot-label'>
            Select Avatar
          </p>
          <img src={xbotPic} className='bot-image col-md-11' onClick={() => { setBot(xbot) }} alt='Avatar 1: XBOT' />
          <img src={ybotPic} className='bot-image col-md-11' onClick={() => { setBot(ybot) }} alt='Avatar 2: YBOT' />
          <p className='label-style'>
            Animation Speed: {Math.round(speed * 100) / 100}
          </p>
          <Slider
            axis="x"
            xmin={0.05}
            xmax={0.50}
            xstep={0.01}
            x={speed}
            onChange={({ x }) => setSpeed(x)}
            className='w-100'
          />
          <p className='label-style'>
            Pause time: {pause} ms
          </p>
          <Slider
            axis="x"
            xmin={0}
            xmax={2000}
            xstep={100}
            x={pause}
            onChange={({ x }) => setPause(x)}
            className='w-100'
          />
        </div>
      </div>
    </div>
  )
}

export default LearnSign;
