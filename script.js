const sites = [
    {
        id: 1,
        title: "마히양가나 라자 마하 비하라",
        enTitle: "Mahiyangana Raja Maha Vihara",
        location: "우바 주, 마히양가나 (Mahiyanganaya, Uva Province)",
        desc: "부처님께서 스리랑카를 처음 방문하셨을 때 세워진 사원으로 알려져 있습니다. 스리랑카 불교의 시작을 알리는 상징적인 장소입니다.",
        touristAppeal: "스리랑카 불교가 시작된 성스러운 장소입니다. 웅장한 다고바를 배경으로 아침 일찍 방문하시면, 현지인들의 경건한 불공과 함께 고즈넉하고 평화로운 분위기를 만끽하실 수 있습니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Mahiyangana_Dagoba.jpg"
    },
    {
        id: 2,
        title: "나가디파 푸라나 비하라야",
        enTitle: "Nagadeepa Purana Viharaya",
        location: "북부 주, 자프나 근교 나이나티부 섬 (Nainativu Island, Northern Province)",
        desc: "스리랑카 북부에 위치하며, 부처님께서 두 나가(Naga) 왕의 분쟁을 중재하기 위해 방문하셨던 성지입니다.",
        touristAppeal: "자프나 반도에서 배를 타고 섬으로 들어가는 독특한 여정이 매력적입니다. 불교 사원과 힌두교 사원이 공존하는 이국적이고 평화로운 바닷가 마을의 정취를 느껴보세요.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/22/Nainathivunakaviharai_2.jpg"
    },
    {
        id: 3,
        title: "켈라니야 라자 마하 비하라",
        enTitle: "Kelaniya Raja Maha Vihara",
        location: "서부 주, 콜롬보 근교 켈라니야 (Kelaniya, Western Province)",
        desc: "부처님의 세 번째이자 마지막 스리랑카 방문지로, 화려한 벽화와 조각으로 유명합니다.",
        touristAppeal: "수도 콜롬보에서 가까워 접근성이 매우 뛰어납니다. 스리랑카 최고의 예술가들이 남긴 아름답고 섬세한 내부 벽화들은 예술에 관심이 많은 여행자라면 절대 놓쳐선 안 될 볼거리입니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Kelaniya_AS1.JPG"
    },
    {
        id: 4,
        title: "스리 파다",
        enTitle: "Sri Pada / Adam's Peak",
        location: "사바라가무와 주, 라트나푸라 (Ratnapura, Sabaragamuwa Province)",
        desc: "정상에 거대한 발자국이 있으며, 불교도들은 이를 부처님의 발자국으로 여겨 성스러운 순례를 떠납니다.",
        touristAppeal: "해발 2,243m의 웅장한 산입니다. 새벽부터 수많은 순례객들과 함께 산에 오르며, 정상에서 맞이하는 일출의 장관과 구름 바다는 일생에 잊지 못할 감동적인 경험을 선사합니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Sri_Pada.JPG"
    },
    {
        id: 5,
        title: "디바 구하바",
        enTitle: "Diva Guhava",
        location: "사바라가무와 주, 쿠루위타 바타토탈레나 동굴 (Kuruwita, Sabaragamuwa Province)",
        desc: "부처님께서 스리 파다를 방문하셨을 때 휴식을 취하셨다고 전해지는 동굴 성지입니다.",
        touristAppeal: "울창한 열대 우림을 지나 만나는 거대한 자연 동굴 사원입니다. 신비로운 정글의 소리와 고요한 동굴 속 불상의 조화가 명상과 힐링을 원하는 여행자에게 완벽한 휴식처를 제공합니다.",
        imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_view_from_the_Batadombalena.jpg"
    },
    {
        id: 6,
        title: "디가바피 라자 마하 비하라야",
        enTitle: "Deegavapi Raja Maha Viharaya",
        location: "동부 주, 암파라 (Ampara, Eastern Province)",
        desc: "동부 지역에 위치하며, 부처님께서 머무르며 명상을 하셨던 뜻깊은 다고바(불탑)가 있습니다.",
        touristAppeal: "스리랑카 동부의 한적하고 넓은 평원 위에 자리잡고 있습니다. 관광객의 발길이 비교적 적어 아주 조용하게 성지를 거닐며 옛 왕국의 신비로움과 여유를 즐길 수 있는 숨겨진 명소입니다.",
        imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Dighavapi_-_2016-08-18.jpg"
    },
    {
        id: 7,
        title: "무티양가나 라자 마하 비하라",
        enTitle: "Muthiyangana Raja Maha Vihara",
        location: "우바 주, 바둘라 (Badulla, Uva Province)",
        desc: "바둘라(Badulla)에 위치한 성지로, 부처님의 땀방울이 진주로 변했다는 전설이 깃든 곳입니다.",
        touristAppeal: "스리랑카에서 가장 아름다운 기차 노선의 종착지인 '바둘라' 중심에 있습니다. 산악 지대의 상쾌한 공기와 시내 한가운데 우뚝 솟은 백색 다고바가 어우러져 독특한 풍경을 자아냅니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/SL_Badulla_asv2020-01_img15_Muthiyangana_Temple.jpg/3840px-SL_Badulla_asv2020-01_img15_Muthiyangana_Temple.jpg"
    },
    {
        id: 8,
        title: "티사 마하 비하라",
        enTitle: "Tissamaharama Raja Maha Vihara",
        location: "남부 주, 티사마하라마 (Tissamaharama, Southern Province)",
        desc: "남부 지역을 대표하는 거대한 다고바로, 기원전 2세기에 세워진 역사적인 건축물입니다.",
        touristAppeal: "얄라 국립공원(Yala National Park)으로 가는 길목에 있어 사파리 여행과 함께 방문하기 좋습니다. 아름다운 티사 호수를 배경으로 해질녘에 빛나는 웅장한 불탑의 모습은 최고의 사진 명소입니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Tissamaharama_Stupa.JPG"
    },
    {
        id: 9,
        title: "자야 스리 마하 보디",
        enTitle: "Jaya Sri Maha Bodhi",
        location: "북중부 주, 아누라다푸라 (Anuradhapura, North Central Province)",
        desc: "인도 보드가야의 보리수 가지를 꺾어와 심은 나무로, 세계에서 가장 오래된 역사를 지닌 성스러운 나무입니다.",
        touristAppeal: "무려 2,200년이 넘는 세월 동안 살아 숨쉬고 있는, 인류 역사상 기록된 가장 오래된 나무 중 하나입니다. 고목 아래에서 끊임없이 기도를 올리는 순례자들의 모습에서 스리랑카인들의 깊은 신앙심을 느낄 수 있습니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/92/Photograph_of_Jaya_Sri_Maha_Bodhi_Anuradhapura_Sri_Lanka.jpg"
    },
    {
        id: 10,
        title: "루완웰리사야",
        enTitle: "Ruwanwelisaya",
        location: "북중부 주, 아누라다푸라 (Anuradhapura, North Central Province)",
        desc: "아누라다푸라에 위치한 거대한 백색 다고바로, 두투가무누 왕에 의해 건설된 스리랑카 불교 건축의 걸작입니다.",
        touristAppeal: "마치 거대한 흰색 진주가 땅에 솟아오른 듯한 압도적인 크기와 아름다움을 자랑합니다. 불탑을 둘러싼 수백 마리의 코끼리 조각벽을 감상하고, 밤이 되면 은은한 조명 아래서 환상적인 야경을 즐겨보세요.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/SL_Anuradhapura_asv2020-01_img11_Ruwanwelisaya_Stupa.jpg/3840px-SL_Anuradhapura_asv2020-01_img11_Ruwanwelisaya_Stupa.jpg"
    },
    {
        id: 11,
        title: "아바야기리",
        enTitle: "Abhayagiri Vihāra",
        location: "북중부 주, 아누라다푸라 (Anuradhapura, North Central Province)",
        desc: "과거 스리랑카 대승불교의 중심지였으며, 거대한 다고바와 아름다운 문스톤 조각으로 유명합니다.",
        touristAppeal: "고대 스리랑카의 학문과 철학이 중심이었던 거대한 사원 단지입니다. 정교하게 조각된 쌍둥이 연못(Kuttam Pokuna)과 스리랑카에서 가장 아름답다고 평가받는 정교한 문스톤(Moonstone) 조각들을 꼭 찾아보세요.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/SL_Anuradhapura_asv2020-01_img31_Abhayagiriya_Stupa.jpg/3840px-SL_Anuradhapura_asv2020-01_img31_Abhayagiriya_Stupa.jpg"
    },
    {
        id: 12,
        title: "제타와나라마야",
        enTitle: "Jetavanaramaya",
        location: "북중부 주, 아누라다푸라 (Anuradhapura, North Central Province)",
        desc: "고대 세계에서 가장 높은 벽돌 건축물 중 하나였으며, 부처님의 허리띠 성유물이 모셔져 있습니다.",
        touristAppeal: "피라미드에 버금가는 어마어마한 양의 붉은 벽돌로 지어진 고대 세계 최고 높이의 기념비적 건축물입니다. 웅장한 붉은 돔 앞에서 서면 그 엄청난 규모와 고대인들의 놀라운 건축 기술에 감탄하게 됩니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/46/Jetavanaramaya_Stupa_profile.jpg"
    },
    {
        id: 13,
        title: "미리사와티야",
        enTitle: "Mirisawetiya Vihara",
        location: "북중부 주, 아누라다푸라 (Anuradhapura, North Central Province)",
        desc: "두투가무누 왕이 자신의 창표를 꽂아둔 곳에 지은 기념비적인 다고바입니다.",
        touristAppeal: "왕이 실수로 부처님께 공양하지 않고 식사를 한 것을 참회하며 지었다는 흥미로운 역사가 있는 다고바입니다. 아누라다푸라 유적지 중에서도 잘 복원되어 있어 맑은 날 파란 하늘과 대비되는 순백의 아름다움을 뽐냅니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/SL_Anuradhapura_asv2020-01_img35_Mirisawetiya_Stupa.jpg/3840px-SL_Anuradhapura_asv2020-01_img35_Mirisawetiya_Stupa.jpg"
    },
    {
        id: 14,
        title: "투파라마야",
        enTitle: "Thuparamaya",
        location: "북중부 주, 아누라다푸라 (Anuradhapura, North Central Province)",
        desc: "스리랑카에서 가장 오래된 다고바로 알려져 있으며, 부처님의 쇄골 사리가 안치되어 있습니다.",
        touristAppeal: "스리랑카 불교 건축의 시초가 되는 뜻깊은 곳입니다. 다고바를 둥글게 감싸고 있는 독특한 돌기둥(Vatadage)들이 인상적이며, 수천 년의 역사를 지닌 고고학적 디테일을 가까이서 관찰할 수 있는 멋진 장소입니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/SL_Anuradhapura_asv2020-01_img34_Thuparamaya_Stupa.jpg/3840px-SL_Anuradhapura_asv2020-01_img34_Thuparamaya_Stupa.jpg"
    },
    {
        id: 15,
        title: "셀라 체티야",
        enTitle: "Sela Cetiya",
        location: "북중부 주, 미힌탈레 (Mihintale, North Central Province)",
        desc: "미힌탈레(Mihintale)에 위치하며, 마힌다 스님이 처음 스리랑카에 불교를 전파한 장소의 성지입니다.",
        touristAppeal: "수많은 계단을 오르면 나타나는 산꼭대기의 아찔하고도 성스러운 사원입니다. 정상에 올라 미풍을 맞으며 내려다보는 아누라다푸라 평원의 탁 트인 전망은 여행의 피로를 한 번에 날려줄 만큼 훌륭합니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Ambasthala_Dagoba_in_Mihintale.jpg/3840px-Ambasthala_Dagoba_in_Mihintale.jpg"
    },
    {
        id: 16,
        title: "키리 비하라",
        enTitle: "Kiri Vehera",
        location: "우바 주, 카타라가마 (Kataragama, Uva Province)",
        desc: "카타라가마(Kataragama)에 위치한 성지로, 완벽한 우유빛 하얀색 다고바가 특징입니다.",
        touristAppeal: "불교도뿐만 아니라 힌두교도, 무슬림 모두가 신성시하는 카타라가마 단지에 위치하고 있습니다. 종교와 문화가 융합된 독특하고 활기찬 축제 분위기를 경험할 수 있으며, 울창한 숲 속의 빛나는 하얀 불탑이 마음을 평온하게 해줍니다.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Kiri_Vehera_at_night.jpg"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('gallery-grid');
    
    // Modal Elements
    const modal = document.getElementById('site-modal');
    const modalClose = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-image');
    const modalNumber = document.getElementById('modal-number');
    const modalTitle = document.getElementById('modal-title');
    const modalEnTitle = document.getElementById('modal-entitle');
    const modalLocationText = document.getElementById('modal-location-text');
    const modalDesc = document.getElementById('modal-desc');
    const modalAppeal = document.getElementById('modal-appeal-text');

    sites.forEach(site => {
        // Create Card Element
        const card = document.createElement('article');
        card.className = 'site-card';
        card.dataset.id = site.id;

        const imgUrl = site.imageUrl;

        // Card inner HTML
        card.innerHTML = `
            <img src="${imgUrl}" alt="${site.title}" class="card-image" loading="lazy">
            <div class="card-content">
                <div class="site-number">${site.id}</div>
                <h3 class="card-title">${site.title}</h3>
                <p class="card-subtitle">${site.enTitle}</p>
                <div class="card-desc">
                    <p>${site.desc}</p>
                </div>
            </div>
        `;
        
        // Add Click Event for Modal
        card.addEventListener('click', () => {
            openModal(site);
        });

        galleryGrid.appendChild(card);
    });

    // Simple scroll animation for cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.site-card');
    cards.forEach((card, index) => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.05}s`;
        observer.observe(card);
    });
    
    // Modal Functions
    function openModal(site) {
        modalImg.src = site.imageUrl;
        modalImg.alt = site.title;
        modalNumber.textContent = `No. ${site.id}`;
        modalTitle.textContent = site.title;
        modalEnTitle.textContent = site.enTitle;
        modalLocationText.textContent = site.location;
        modalDesc.textContent = site.desc;
        modalAppeal.textContent = site.touristAppeal;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
    
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    modalClose.addEventListener('click', closeModal);
    
    // Close modal when clicking outside the modal content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});
