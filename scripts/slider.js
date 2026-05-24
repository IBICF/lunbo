(function() {
    function Slider(opt) {
        if (!opt) {
            throw new Error('请输入参数');
        }

        this.oDiv = opt.oDiv;
        if (!this.oDiv) {
            throw new Error('请输入父节点 oDiv');
        }

        this.oDiv.style.height = opt.height || '450px';
        this.oDiv.style.width = opt.width || '100%';
        if (this.oDiv.classList) {
            this.oDiv.classList.add('slider');
        }

        this.imgs = opt.imgs || [];
        this.hrefs = opt.hrefs || [];

        this.ulName = 'slider-ul';
        this.liName = 'slider-li';
        this.navName = 'slider-nav';
        this.navActive = 'slider-active';
        this.btnName = 'slider-btn';

        this.curIndex = 0;
        this.auto_time = null;
        this.time = opt.time || 2000;
        this.len = this.imgs.length;

        this.slideEls = null;
        this.navEls = null;

        this.init();
    }

    Slider.prototype.init = function() {
        this.oDiv.onmouseover = this.stopPlay.bind(this);
        this.oDiv.onmouseout = this.autoPlay.bind(this);

        this.createUl();
        if (this.len > 1) {
            this.createButton();
            this.createNav();
            this.autoPlay();
        }
    }

    Slider.prototype.createUl = function() {
        var oUl = document.createElement('ul');
        oUl.className = this.ulName;

        for (var i = 0; i < this.len; i++) {
            var oLi = document.createElement('li');
            oLi.className = this.liName;

            var oA = document.createElement('a');
            oA.href = this.hrefs[i] || '#';
            oA.style.backgroundImage = 'url(' + this.imgs[i] + ')';

            oLi.appendChild(oA);
            oUl.appendChild(oLi);
        }
        if (oUl.children[0]) {
            oUl.children[0].style.opacity = 1;
        }
        this.oDiv.appendChild(oUl);
        this.slideEls = oUl.children;
    }

    Slider.prototype.createButton = function() {
        var oPre = document.createElement('span');
        oPre.innerHTML = '&lt';
        oPre.className = this.btnName;
        this.oDiv.appendChild(oPre);

        var oNext = document.createElement('span');
        oNext.innerHTML = '&gt';
        oNext.className = this.btnName;
        this.oDiv.appendChild(oNext);

        oPre.onclick = this.preSlider.bind(this);
        oNext.onclick = this.nextSlider.bind(this);
    }

    Slider.prototype.createNav = function() {
        var oUl = document.createElement('ul');
        oUl.classList.add(this.navName);
        oUl.classList.add('clearfix');

        for (var i = 0; i < this.len; i++) {
            var oLi = document.createElement('li');
            oLi.innerHTML = i + 1;
            oUl.appendChild(oLi);
        }

        if (oUl.children[0]) {
            oUl.children[0].classList.add(this.navActive);
        }
        this.oDiv.appendChild(oUl);

        this.navEls = oUl.children;
        for (var j = 0; j < this.navEls.length; j++) {
            this.bindNavItem(this.navEls[j], j);
        }
    }

    Slider.prototype.bindNavItem = function(el, index) {
        var that = this;
        el.onmouseover = function() {
            that.switchTo(index);
        };
    }

    Slider.prototype.autoPlay = function() {
        this.stopPlay();
        this.auto_time = setInterval(this.nextSlider.bind(this), this.time);
    }

    Slider.prototype.stopPlay = function() {
        if (this.auto_time) {
            clearInterval(this.auto_time);
            this.auto_time = null;
        }
    }

    Slider.prototype.preSlider = function() {
        this.switchTo(this.curIndex - 1);
    }

    Slider.prototype.nextSlider = function() {
        this.switchTo(this.curIndex + 1);
    }

    Slider.prototype.switchTo = function(nextIndex) {
        if (!this.slideEls || this.len === 0) {
            return;
        }

        var targetIndex = nextIndex;
        if (targetIndex < 0) {
            targetIndex = this.len - 1;
        } else if (targetIndex > this.len - 1) {
            targetIndex = 0;
        }

        if (targetIndex === this.curIndex) {
            return;
        }

        this.setSlideOpacity(this.curIndex, 0);
        this.curIndex = targetIndex;
        this.setSlideOpacity(this.curIndex, 1);
        this.changeNav();
    }

    Slider.prototype.setSlideOpacity = function(index, opacity) {
        if (this.slideEls && this.slideEls[index]) {
            this.slideEls[index].style.opacity = opacity;
        }
    }

    Slider.prototype.changeSlider = function(opacity) {
        this.setSlideOpacity(this.curIndex, opacity);
    }

    Slider.prototype.changeNav = function() {
        if (!this.navEls || !this.navEls[this.curIndex]) {
            return;
        }

        var activeEl = this.oDiv.querySelector('.' + this.navName + ' li.' + this.navActive);
        if (activeEl) {
            activeEl.classList.remove(this.navActive);
        }
        this.navEls[this.curIndex].classList.add(this.navActive);
    }

    window.Slider = Slider;
})();
