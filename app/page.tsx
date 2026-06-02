'use client';

import type { FormEvent } from "react";
import { useState } from "react";

export default function Home() {
  const [formNote, setFormNote] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") || "您";
    const arrivalTime = String(data.get("arrivalTime") || "").replace("T", " ");
    setFormNote(`${name}，预约信息已记录。门店会尽快与您确认 ${arrivalTime} 的到店安排。`);
    form.reset();
  }

  return (
    <>
      <header className="topbar">
          <nav className="nav" aria-label="主导航">
            <a className="brand" href="#top" aria-label="泡泡爪宠物洗护店首页">
              <span className="brand-mark">P</span>
              <span>泡泡爪宠物洗护店</span>
            </a>
            <div className="nav-links">
              <a href="#services">服务</a>
              <a href="#process">流程</a>
              <a href="#reviews">评价</a>
              <a href="#location">门店</a>
            </div>
            <a className="btn" href="#booking">预约洗护</a>
          </nav>
        </header>
      
        <section className="hero" id="top">
          <div className="hero-inner">
            <div className="eyebrow">一宠一巾一消毒，透明可见洗护流程</div>
            <h1>让毛孩子清爽、放松、香香回家</h1>
            <p>泡泡爪为猫狗提供基础洗护、深层护理、造型修剪和皮毛养护。独立洗护间、低噪吹风和温和用品，让敏感宠物也能安心完成护理。</p>
            <div className="hero-actions">
              <a className="btn" href="#booking">立即预约</a>
              <a className="btn secondary" href="#services">查看套餐</a>
            </div>
          </div>
        </section>
      
        <div className="hero-strip" aria-label="门店亮点">
          <div className="strip-item">
            <div className="strip-value">30min</div>
            <div className="strip-label">到店基础体检与毛发评估</div>
          </div>
          <div className="strip-item">
            <div className="strip-value">1v1</div>
            <div className="strip-label">专属美容师全程照看</div>
          </div>
          <div className="strip-item">
            <div className="strip-value">6步</div>
            <div className="strip-label">洗、护、吹、梳、修、查</div>
          </div>
          <div className="strip-item">
            <div className="strip-value">24h</div>
            <div className="strip-label">护理后状态回访提醒</div>
          </div>
        </div>
      
        <main>
          <section id="services">
            <div className="container">
              <div className="section-head">
                <h2>热门洗护套餐</h2>
                <p>按宠物体型、毛量和皮肤状态定制护理时长。到店后美容师会先确认毛结、耳道、指甲和皮肤情况。</p>
              </div>
              <div className="services">
                <article className="card service-card">
                  <div className="service-top">
                    <div className="service-icon">A</div>
                    <span className="badge">日常推荐</span>
                  </div>
                  <h3>清爽基础洗护</h3>
                  <p>适合定期清洁、毛发状态良好的猫狗。</p>
                  <div className="price">¥88 <span>起</span></div>
                  <ul>
                    <li>温和沐浴与护毛</li>
                    <li>耳眼清洁、剪指甲</li>
                    <li>低噪吹干与顺毛梳理</li>
                  </ul>
                </article>
      
                <article className="card service-card">
                  <div className="service-top">
                    <div className="service-icon">B</div>
                    <span className="badge">换季护理</span>
                  </div>
                  <h3>深层皮毛护理</h3>
                  <p>适合换毛、毛躁、轻微打结和皮肤敏感的宠物。</p>
                  <div className="price">¥168 <span>起</span></div>
                  <ul>
                    <li>皮肤状态检查</li>
                    <li>滋养护毛与开结护理</li>
                    <li>护理报告与居家建议</li>
                  </ul>
                </article>
      
                <article className="card service-card">
                  <div className="service-top">
                    <div className="service-icon">C</div>
                    <span className="badge">造型焕新</span>
                  </div>
                  <h3>精修造型套餐</h3>
                  <p>适合泰迪、比熊、雪纳瑞等需要定期修型的犬种。</p>
                  <div className="price">¥228 <span>起</span></div>
                  <ul>
                    <li>脸型、脚型、尾型精修</li>
                    <li>卫生区与脚底毛修剪</li>
                    <li>完工照片与造型建议</li>
                  </ul>
                </article>
              </div>
            </div>
          </section>
      
          <section className="process-band" id="process">
            <div className="container">
              <div className="section-head">
                <h2>安心洗护流程</h2>
                <p>每一只宠物都有自己的节奏。我们先安抚再护理，尽量减少等待、噪音和陌生环境压力。</p>
              </div>
              <div className="process">
                <article className="step">
                  <div className="step-number">1</div>
                  <h3>到店评估</h3>
                  <p>确认体重、毛结、皮肤、耳道和情绪状态。</p>
                </article>
                <article className="step">
                  <div className="step-number">2</div>
                  <h3>分区清洁</h3>
                  <p>用适合肤质的用品完成沐浴、按摩和冲净。</p>
                </article>
                <article className="step">
                  <div className="step-number">3</div>
                  <h3>低噪吹梳</h3>
                  <p>边吹边梳，控制温度，减少飞毛和应激。</p>
                </article>
                <article className="step">
                  <div className="step-number">4</div>
                  <h3>交付回访</h3>
                  <p>检查耳眼、指甲和毛发干燥度，护理后回访。</p>
                </article>
              </div>
            </div>
          </section>
      
          <section id="booking">
            <div className="container split">
              <div className="notice">
                <h2>今天想洗澡，提前预约更稳</h2>
                <p>周末和节假日前后比较容易满位。提交预约后，我们会根据宠物体型和服务内容预留合适时段。</p>
                <a className="btn secondary" href="tel:400-668-2026">电话咨询：400-668-2026</a>
                <div className="checks">
                  <div className="check"><strong>独立毛巾</strong>不同宠物分开收纳和清洗。</div>
                  <div className="check"><strong>用品分肤质</strong>幼宠、敏感肌、长毛各有方案。</div>
                  <div className="check"><strong>透明报价</strong>开结、除蚤等加项先确认。</div>
                  <div className="check"><strong>可看进度</strong>护理完成前发送照片提醒。</div>
                </div>
              </div>
      
              <form className="booking" id="bookingForm" onSubmit={handleSubmit}>
                <h2>预约到店</h2>
                <div className="form-grid">
                  <label>
                    联系人
                    <input name="name" type="text" placeholder="例如：李女士" required />
                  </label>
                  <label>
                    手机号
                    <input name="phone" type="tel" placeholder="用于确认预约" required />
                  </label>
                  <label>
                    期望到店时间
                    <input name="arrivalTime" type="datetime-local" required />
                  </label>
                  <label>
                    宠物类型
                    <select name="pet">
                      <option>小型犬</option>
                      <option>中大型犬</option>
                      <option>猫咪</option>
                      <option>多只宠物</option>
                    </select>
                  </label>
                  <label>
                    想预约的服务
                    <select name="service">
                      <option>清爽基础洗护</option>
                      <option>深层皮毛护理</option>
                      <option>精修造型套餐</option>
                      <option>先到店评估</option>
                    </select>
                  </label>
                  <label>
                    备注
                    <textarea name="message" placeholder="可填写宠物年龄、体重、是否怕吹风等"></textarea>
                  </label>
                  <button className="btn" type="submit">提交预约</button>
                </div>
                <p className="form-note" id="formNote" aria-live="polite">{formNote}</p>
              </form>
            </div>
          </section>
      
          <section id="reviews">
            <div className="container">
              <div className="section-head">
                <h2>附近宠主这样说</h2>
                <p>我们不追求把宠物洗得最快，而是希望每次护理都稳定、细致、可沟通。</p>
              </div>
              <div className="reviews">
                <article className="card review">
                  <div className="stars">★★★★★</div>
                  <p>我家比熊以前很怕吹风，这次美容师会停下来安抚，修出来的脸型也很圆润。</p>
                  <strong>糖糖家长</strong>
                </article>
                <article className="card review">
                  <div className="stars">★★★★★</div>
                  <p>猫咪洗完没有乱喷香水，毛很蓬，耳朵和指甲都处理得很干净。</p>
                  <strong>奶盖家长</strong>
                </article>
                <article className="card review">
                  <div className="stars">★★★★★</div>
                  <p>价格会提前说清楚，开结没有硬拉，回家后还提醒我怎么梳毛。</p>
                  <strong>可乐家长</strong>
                </article>
              </div>
            </div>
          </section>
      
          <section className="location-band" id="location">
            <div className="container location">
              <div className="map" aria-label="门店位置示意图">
                <span className="map-road road-shuxi" aria-hidden="true"></span>
                <span className="map-lane road-jinshui" aria-hidden="true"></span>
                <span className="map-lane road-jinliang" aria-hidden="true"></span>
                <span className="map-label label-shuxi">蜀西路</span>
                <span className="map-label label-jinshui">金水巷</span>
                <span className="map-label label-jinliang">金粮路</span>
                <span className="map-poi poi-school">成都外国语学校</span>
                <span className="map-poi poi-home">红星美凯龙</span>
                <span className="map-poi poi-mall">中海国际购物公园</span>
                <div className="store-pin">
                  <strong>泡泡爪宠物洗护店</strong>
                  <span>金水巷200号</span>
                  <i aria-hidden="true"></i>
                </div>
              </div>
              <div className="info">
                <h2>门店信息</h2>
                <dl>
                  <div>
                    <dt>地址</dt>
                    <dd>成都市蜀西路金水巷200号</dd>
                  </div>
                  <div>
                    <dt>营业时间</dt>
                    <dd>周一至周日 10:00-20:30</dd>
                  </div>
                  <div>
                    <dt>联系电话</dt>
                    <dd>400-668-2026</dd>
                  </div>
                  <div>
                    <dt>到店提示</dt>
                    <dd>建议提前 10 分钟到店，幼宠和敏感宠请带常用零食。</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
        </main>
      
        <aside className="footer-booking" aria-label="快捷预约">
          <div>
            <strong>今日仍可预约少量时段</strong>
            <span>提交后由门店电话确认具体时间</span>
          </div>
          <a className="btn" href="#booking">去预约</a>
        </aside>
    </>
  );
}
