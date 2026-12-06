---
title: About
layout: about
menu:
    main: 
        weight: 1
        params:
            icon: home

comments: false
---

<div class="resume-container">

<!-- 个人特质 -->
<section class="resume-section traits">
<h2 class="section-title">🎯 个人特质</h2>
<div class="traits-container">
    <div class="trait-card">
        <div class="trait-icon">💡</div>
        <h3 class="trait-title">创新思维</h3>
        <div class="trait-desc">善于发现问题并提出创新解决方案，具有较强的独立思考能力</div>
    </div>
    <div class="trait-card">
        <div class="trait-icon">🤝</div>
        <h3 class="trait-title">团队协作</h3>
        <div class="trait-desc">优秀的沟通协调能力，能够与团队成员高效配合完成项目</div>
    </div>
    <div class="trait-card">
        <div class="trait-icon">📚</div>
        <h3 class="trait-title">持续学习</h3>
        <div class="trait-desc">对新技术保持热情，主动学习前沿知识并应用于实践</div>
    </div>
    <div class="trait-card">
        <div class="trait-icon">⚡</div>
        <h3 class="trait-title">执行力强</h3>
        <div class="trait-desc">目标导向，能够高效推进项目进度，按时交付高质量成果</div>
    </div>
</div>
</section>

<!-- 学习经历 -->
<section class="resume-section education">
<h2 class="section-title">🎓 学习经历</h2>
<div class="timeline">
    <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-date">2024.09 - 至今</div>
        <h3 class="timeline-title">哈尔滨工业大学</h3>
        <div class="timeline-subtitle">人工智能专业 · 本科</div>
    </div>
    <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-date">2021.09 - 2024.06</div>
        <h3 class="timeline-title">汕头市潮阳实验学校</h3>
        <div class="timeline-subtitle">理科方向</div>
        <p class="award-line">信息竞赛 · 二等奖</p>
    </div>
    <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-date">2018.09 - 2021.06</div>
        <h3 class="timeline-title">汕头市潮阳实验初中</h3>
    </div>
</div>
</section>

<!-- 项目经历 -->
<section class="resume-section projects">
<div class="resume-section-heading"><h2 class="section-title">💼 项目经历</h2><a class="resume-project-link" href="{{< relref "/page/projects" >}}">查看全部项目</a></div>
<div class="resume-project-grid">
    <div class="project-card">
        <h3 class="project-title">无人机机械臂远程抓取控制</h3>
        <div class="project-tags">
            <span class="project-tag">Python</span>
            <span class="project-tag">Arduino</span>
            <span class="project-tag">舵机控制</span>
        </div>
        <div class="project-desc">构建地面站，远程控制机上机械臂抓取物品。</div>
        {{< project-award "P002" >}}
    </div>
    <div class="project-card">
        <h3 class="project-title">在线英文语音ai评测</h3>
        <div class="project-tags">
            <span class="project-tag">go</span>
            <span class="project-tag">nginx</span>
            <span class="project-tag">WebSocket</span>
        </div>
        <div class="project-desc">前后端搭建完整web，配置和部署讯飞API，实时评测用户提供的语音。</div>
    </div>
    <div class="project-card">
        <h3 class="project-title">个人博客系统</h3>
        <div class="project-tags">
            <span class="project-tag">Hugo</span>
            <span class="project-tag">Go</span>
            <span class="project-tag">GitHub Pages</span>
        </div>
        <div class="project-desc">基于 Hugo 静态站点生成器搭建的个人博客，支持 Markdown 写作、代码高亮、暗黑模式等功能。</div>
        <a href="https://github.com/Ceritor-Hanio/Ceritor-Hanio.github.io" class="project-link">查看项目 →</a>
    </div>
</div>
</section>

<!-- 技术栈 -->
<section class="resume-section skills">
<h2 class="section-title">🛠️ 技术栈</h2>
<div class="skills-container">
    <div class="skill-category">
        <h3 class="skill-category-title">编程语言</h3>
        <div class="skill-tags">
            <span class="skill-tag">Python</span>
            <span class="skill-tag">C</span>
            <span class="skill-tag">C++</span>
            <span class="skill-tag">Go</span>
            <span class="skill-tag">JavaScript</span>
            <span class="skill-tag">TypeScript</span>
            <span class="skill-tag">Java</span>
        </div>
    </div>
    <div class="skill-category">
        <h3 class="skill-category-title">机器学习与计算机视觉</h3>
        <div class="skill-tags">
            <span class="skill-tag">PyTorch</span>
            <span class="skill-tag">YOLOv8</span>
            <span class="skill-tag">OpenCV</span>
            <span class="skill-tag">LeRobot</span>
            <span class="skill-tag">ACT</span>
            <span class="skill-tag">PPO</span>
            <span class="skill-tag">行为克隆（BC）</span>
            <span class="skill-tag">昇腾 CANN</span>
        </div>
    </div>
    <div class="skill-category">
        <h3 class="skill-category-title">机器人与仿真</h3>
        <div class="skill-tags">
            <span class="skill-tag">ROS / ROS 2</span>
            <span class="skill-tag">Gazebo</span>
            <span class="skill-tag">PX4 / MAVROS</span>
            <span class="skill-tag">RACER</span>
            <span class="skill-tag">EGO-Planner</span>
            <span class="skill-tag">Arduino</span>
            <span class="skill-tag">SO101</span>
        </div>
    </div>
    <div class="skill-category">
        <h3 class="skill-category-title">前端技术</h3>
        <div class="skill-tags">
            <span class="skill-tag">React</span>
            <span class="skill-tag">Vue</span>
            <span class="skill-tag">Next.js</span>
            <span class="skill-tag">Tailwind CSS</span>
        </div>
    </div>
    <div class="skill-category">
        <h3 class="skill-category-title">后端与数据存储</h3>
        <div class="skill-tags">
            <span class="skill-tag">Node.js</span>
            <span class="skill-tag">WebSocket</span>
            <span class="skill-tag">MySQL</span>
            <span class="skill-tag">Redis</span>
            <span class="skill-tag">MinIO</span>
        </div>
    </div>
    <div class="skill-category">
        <h3 class="skill-category-title">开发与部署</h3>
        <div class="skill-tags">
            <span class="skill-tag">Linux</span>
            <span class="skill-tag">Git</span>
            <span class="skill-tag">Docker</span>
            <span class="skill-tag">Hugo</span>
            <span class="skill-tag">GitHub Pages</span>
        </div>
    </div>
</div>
</section>

</div>
