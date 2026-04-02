var config = {
    style: 'mapbox://styles/fmichielli/cmn8bbyw3002j01s6c3p00dfi',
    accessToken: 'pk.eyJ1IjoiZm1pY2hpZWxsaSIsImEiOiJjbW43dTJybGowNDE0MnFvZG9hZzAwY3hmIn0.sOEjbwqIod1HWa1_om1XDA' , 
    showMarkers: false,
    markerColor: '#3FB1CE',
    theme: 'light',
    use3dTerrain: true,
    title: 'Small Businesses of New York City',
    subtitle: 'A story of Women and Minority-Owned Businesses in NYC',
    byline: 'By Frankie Michielli',
    footer: 'Source: SBS Certified Business List, NYC OpenData, Last Updated March 17, 2026',
    chapters: [
        {
            id: 'chapter-1',
            alignment: 'left',
            hidden: false,
            title: 'Small Businesses',
            description: "Small businesses are a vital part of NYC's economy and community development",
            location: {
                center: [ -73.945036, 40.734321],
                zoom: 11,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },

        {
            id: 'chapter-2',
            alignment: 'left',
            hidden: false,
            title: 'Women and Minority-Owned Business Enterprises',
            description: 'Through the Small Business Services certification program, the City certifies, promotes, and fosters the growth of the minority and women-owned businesses.',
            location: {
                center: [-73.945036, 40.734321],
                zoom: 11,
                pitch: 0,
                bearing: 0
            }
            ,mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'chapter-3',
            alignment: 'left',
            hidden: false,
            title: 'Women-Owned Business Enterprises',
            description: 'Some small businesses reveal the history of New York. A.J. McNulty & Company, Inc. is a New York City union erector of structural steel, precast concrete, and natural stone panels. Founded in 1925, during the early days of high-rise steel construction, A.J. McNulty & Co., Inc. has played an integral role in the construction of New York City’s most iconic and complex buildings. It continues to be a woman-owned, third-generation family business.',
            location: {
                center: [-73.92305, 40.73246],
                zoom: 17,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'chapter-4',
            alignment: 'left',
            hidden: false,
            title: 'Minority-Owned Business Enterprises',
            description: 'Other businesses respond to modern needs. Nventiv Health & Beyond Corp., a woman and Black-owned business founded in 2025, provides health care consulting and health education services. ',
            location: {
                center: [-73.82448, 40.81524],
                zoom: 17,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]}
    ],

    
};

