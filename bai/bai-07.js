/* Bài 7: Ai Cập và Lưỡng Hà cổ đại.
   Lời bài do chúng tôi tóm tắt lại. Hình minh hoạ tự vẽ bằng SVG. Lược đồ vẽ từ dữ liệu Natural Earth. */
(function(){
var U=VE.U,T=VE.T,bong=VE.bong,wrap=VE.wrap,sky=VE.sky,may=VE.may,card=VE.the;
var M={"pj": [23.5, 40.0, 21.8182, 25.3875], "vn": "", "W": 600, "H": 470, "land": "M606.0 299.1L602.0 291.6L601.4 286.2L600.5 284.8L597.1 282.6L596.6 281.1L597.3 277.7L592.9 275.5L592.3 273.9L592.4 268.6L581.9 255.9L579.7 248.8L577.8 248.6L568.5 253.1L565.7 250.6L557.5 246.1L556.4 244.4L558.5 243.5L560.5 244.3L561.8 243.4L561.3 241.9L559.2 240.9L556.4 241.0L557.2 242.4L554.5 243.8L554.0 245.6L554.6 250.8L552.7 253.0L549.2 253.2L547.5 254.5L544.5 255.4L537.6 252.8L534.2 253.6L534.7 258.0L537.7 264.7L533.9 263.6L528.5 269.3L531.2 270.0L534.5 269.5L535.7 270.2L538.6 279.8L541.9 285.3L548.2 301.3L552.2 307.3L552.7 309.7L551.9 311.6L554.3 314.1L561.5 317.5L560.2 318.9L565.2 325.4L568.1 326.2L572.0 331.2L577.9 334.4L581.5 338.6L578.8 337.7L578.4 338.2L578.8 342.0L582.2 345.1L582.8 347.6L581.6 352.9L578.9 352.6L580.0 356.4L583.4 365.0L588.1 370.0L590.4 378.6L595.7 386.2L596.7 383.6L594.6 370.7L597.1 365.3L600.1 355.9L602.4 353.4L605.7 351.5L608.5 355.1L611.8 357.9L612.5 361.0L610.6 367.5L613.3 379.5L609.3 389.2L605.8 390.8L607.4 391.9L609.0 391.7L609.1 392.7L606.8 397.6L611.7 398.9L612.4 398.9L613.2 397.6L614.5 399.8L616.7 399.7L617.3 404.3L618.4 405.9L621.8 406.7L621.8 495.1L351.9 495.1L348.9 489.0L344.2 483.0L340.2 474.5L341.5 471.4L341.4 469.2L337.9 460.0L338.9 451.8L340.3 447.0L339.5 441.9L338.2 439.2L338.3 437.4L336.8 436.5L335.6 434.6L336.9 434.6L333.7 430.4L331.8 423.8L326.5 413.5L322.7 408.5L314.6 401.5L312.5 401.4L310.1 399.2L306.4 398.8L298.5 385.4L300.4 381.8L297.8 373.4L292.8 364.5L289.4 361.7L287.5 354.4L284.0 352.8L278.2 340.3L269.5 328.2L267.6 323.5L263.6 319.1L260.2 311.4L254.8 303.8L252.6 302.4L244.8 301.3L242.7 303.0L242.5 300.9L246.1 291.8L246.5 286.4L250.5 267.0L250.3 265.2L245.2 272.4L242.6 285.4L238.8 295.6L237.8 304.2L233.9 310.6L230.1 309.0L223.9 303.4L220.2 298.2L212.7 290.2L210.1 279.8L204.4 272.0L201.2 266.0L197.8 254.5L195.8 255.8L196.1 257.6L193.3 263.3L194.1 265.7L198.5 271.1L199.8 281.1L202.6 284.7L205.1 290.3L211.7 299.4L218.1 305.3L219.2 307.2L219.3 314.6L222.5 321.4L224.8 323.2L225.8 325.3L228.2 338.9L230.2 341.4L236.3 354.8L241.4 363.3L255.1 394.1L261.3 402.3L268.0 407.8L264.7 407.5L262.7 408.2L261.9 411.8L262.3 420.4L266.1 433.0L270.8 438.2L277.7 441.0L281.8 447.0L290.8 454.5L291.7 456.6L292.0 462.8L293.0 467.5L296.3 474.1L300.2 479.6L300.2 481.4L297.8 479.7L297.6 482.8L299.5 493.6L299.2 495.1L-21.8 495.1L-21.8 182.7L-8.9 187.4L-8.1 191.7L-8.6 194.7L-4.7 197.7L6.5 199.1L13.7 202.9L25.8 202.7L31.7 204.3L33.3 206.1L37.6 214.9L41.1 215.5L52.2 212.7L71.3 216.5L81.8 218.9L88.1 223.1L94.5 223.5L97.5 226.0L109.4 227.2L121.6 232.8L129.3 230.3L140.3 222.7L142.9 221.7L146.7 221.9L150.4 216.9L154.3 216.5L162.0 214.1L161.1 215.2L154.1 217.9L157.1 218.2L163.7 216.7L164.8 213.5L165.4 213.2L175.1 216.9L176.9 216.9L183.0 214.7L188.4 219.8L187.1 219.7L183.1 216.2L182.7 218.0L180.5 221.1L185.6 222.9L187.7 226.1L190.0 225.5L191.6 223.4L190.2 221.0L190.9 221.0L198.6 226.7L210.1 224.2L211.5 226.3L215.5 225.2L221.8 225.2L227.0 223.9L232.9 220.8L239.7 213.5L243.9 205.7L253.3 175.6L264.3 151.5L265.0 146.0L268.5 141.2L272.2 138.4L270.3 128.2L271.5 121.3L270.6 116.3L267.6 112.4L269.2 105.4L271.8 101.6L268.6 93.7L270.2 91.2L276.8 84.8L276.7 81.1L273.8 78.4L265.3 83.2L264.6 85.0L262.6 86.4L259.5 86.9L244.4 80.8L235.6 86.2L228.1 94.1L222.4 96.9L205.7 99.1L202.8 100.6L197.1 99.0L193.7 96.9L185.9 88.0L168.9 80.7L155.9 79.6L154.5 81.3L154.0 88.2L151.6 94.7L150.3 95.4L146.9 93.7L135.0 97.6L124.9 93.3L123.1 91.5L120.8 83.9L119.3 83.4L117.7 84.4L116.0 84.4L108.7 81.1L104.8 80.9L102.4 84.1L98.6 85.4L98.5 84.5L100.0 82.5L93.9 82.9L90.7 84.4L86.3 83.5L86.6 82.6L90.1 81.6L98.3 80.4L103.5 75.4L84.0 75.7L82.1 76.8L81.8 74.2L82.9 72.9L88.0 72.0L87.7 69.8L84.6 67.5L81.1 66.3L79.6 60.8L77.8 59.5L78.1 58.7L81.3 57.7L81.9 53.8L81.4 51.3L75.1 49.2L73.7 49.4L72.2 47.3L69.4 45.7L67.3 47.0L60.9 43.7L62.0 41.4L63.6 41.4L63.9 39.6L62.7 36.5L62.8 34.9L64.2 34.5L65.8 34.8L67.3 36.6L67.5 40.1L69.3 42.3L70.4 40.1L73.3 41.3L78.5 40.2L79.5 39.3L75.7 39.4L74.3 38.5L71.2 32.8L74.4 31.1L76.7 28.3L72.3 26.4L73.2 22.5L69.4 18.0L74.4 12.3L74.2 11.4L72.6 11.1L57.0 13.5L56.6 12.2L57.9 8.7L57.8 3.2L58.5 0.3L61.4 -0.6L64.9 -5.0L70.6 -10.2L76.6 -10.1L79.0 -11.5L82.6 -11.6L83.6 -9.5L86.7 -8.1L92.2 -8.3L94.9 -9.7L92.3 -12.2L95.5 -13.0L98.0 -12.4L96.6 -9.7L97.4 -9.4L104.5 -10.2L111.9 -9.6L120.2 -9.9L121.2 -10.8L115.4 -13.6L119.1 -16.0L121.2 -16.5L138.4 -18.7L138.5 -19.3L128.0 -20.5L125.7 -21.5L121.1 -25.4L314.7 -25.4L324.7 -23.5L328.5 -23.8L333.6 -25.4L354.6 -25.4L362.8 -23.9L368.2 -25.4L561.9 -25.4L566.3 -20.3L572.0 -15.4L578.0 -14.6L582.2 -12.8L584.9 -10.5L586.2 -7.1L581.3 -8.2L576.4 -8.0L568.4 -4.9L566.8 -2.2L563.4 9.9L564.3 16.5L562.2 18.1L560.0 24.6L559.0 25.3L558.8 23.2L556.7 22.0L555.5 23.4L553.1 30.1L553.5 40.8L555.5 53.6L558.1 59.2L564.5 63.0L581.0 65.8L582.9 67.5L585.6 72.4L589.8 75.8L598.4 81.0L602.6 82.7L616.6 85.9L621.8 85.8L621.8 309.0L612.9 308.1L606.1 301.3L606.0 299.1ZM588.4 349.6L591.0 349.3L590.4 350.4L591.5 352.3L591.7 355.4L590.7 360.3L588.3 356.3L588.9 353.9L588.1 350.6L588.4 349.6ZM536.3 259.0L538.6 254.4L542.1 259.4L542.0 261.6L540.6 263.4L538.5 263.7L537.7 262.4L536.3 259.0ZM283.7 364.4L284.4 363.3L285.6 365.1L289.0 366.6L293.6 370.3L291.8 371.1L288.5 367.3L284.3 365.5L283.7 364.4ZM230.2 127.2L222.5 127.7L216.3 133.3L208.6 135.2L207.4 137.9L206.0 137.7L204.4 135.5L200.6 135.8L195.3 133.8L192.4 128.1L192.0 124.8L194.0 125.7L199.7 122.3L202.3 122.9L204.7 122.4L206.0 117.0L214.0 118.3L220.5 117.9L230.5 114.9L238.1 111.0L241.2 110.1L227.8 119.5L227.1 121.8L230.2 127.2ZM92.0 97.2L96.3 92.8L103.2 90.5L103.2 92.1L101.3 96.2L99.7 98.3L100.1 99.9L97.4 100.3L94.8 103.3L93.2 103.9L92.0 102.6L92.9 99.8L92.0 97.2ZM61.7 -3.1L59.0 -1.9L60.2 -5.1L60.1 -8.0L64.3 -11.3L70.3 -13.8L71.8 -15.9L56.8 -15.5L54.8 -19.5L51.4 -21.4L43.6 -22.5L39.8 -23.9L38.2 -23.7L35.0 -25.3L28.2 -21.8L21.3 -24.1L19.3 -23.2L16.0 -20.0L12.7 -18.4L5.7 -19.0L5.3 -17.2L8.3 -13.8L7.2 -12.2L8.0 -10.6L11.6 -10.4L15.6 -8.3L18.4 -3.7L14.4 -7.1L9.0 -9.1L7.1 -9.3L5.0 -8.4L4.8 -7.3L10.2 -2.9L10.9 -0.6L9.8 0.9L7.3 -0.6L3.6 -5.7L-1.6 -6.7L-2.5 -5.6L-1.5 -2.9L3.8 1.0L2.8 1.9L-2.3 0.3L-3.7 -2.3L-4.1 -5.5L-13.2 -10.2L-14.2 -12.5L-12.6 -15.0L-15.0 -14.7L-19.0 -12.6L-18.7 -9.3L-20.3 -3.0L-19.8 -0.9L-14.5 5.1L-11.4 11.1L-8.7 12.9L-5.8 16.3L-3.8 20.9L-6.1 22.7L-7.5 22.8L-8.3 22.0L-7.2 20.0L-7.4 18.8L-11.1 17.0L-12.6 17.6L-14.4 18.8L-13.4 21.1L-11.7 24.6L-9.5 24.4L-15.2 27.9L-20.3 28.8L-10.5 31.9L-7.9 33.8L-5.4 34.0L-2.9 37.4L1.5 38.4L4.0 41.8L10.2 43.8L11.4 47.2L12.3 56.5L12.1 58.1L10.3 59.0L0.8 49.9L-9.9 53.2L-10.1 53.9L-7.7 56.0L-7.7 58.0L-6.6 60.4L-2.3 61.4L-0.2 64.4L-0.2 65.0L-7.4 67.7L-8.7 66.9L-8.8 65.0L-10.6 63.9L-15.8 61.3L-16.9 62.4L-16.0 66.2L-14.2 68.8L-9.6 79.9L-9.3 81.9L-10.0 85.2L-7.4 90.2L-11.3 88.1L-14.6 84.1L-15.7 81.6L-19.5 81.8L-21.8 86.6L-21.8 47.6L-17.2 49.6L-15.3 51.3L-12.6 51.8L-13.2 49.5L-8.2 48.9L-6.9 47.4L-8.9 45.8L-14.5 44.8L-21.8 40.8L-21.8 -25.4L90.9 -25.4L87.3 -24.7L85.7 -21.3L82.0 -17.5L71.4 -12.6L61.7 -3.1ZM84.0 79.5L79.7 81.8L74.6 83.1L77.7 80.2L81.1 78.7L84.0 79.5ZM81.2 106.1L79.8 111.0L81.5 114.8L80.2 115.1L79.4 116.6L78.5 115.3L78.9 114.0L77.9 111.8L79.8 108.5L79.8 106.9L81.2 106.1ZM73.0 59.8L70.3 58.3L67.2 57.8L68.5 56.3L70.8 55.6L77.2 56.6L77.6 58.2L73.0 59.8ZM65.2 23.5L66.5 25.5L63.1 26.0L58.1 24.7L56.9 23.3L60.5 20.4L58.4 20.5L56.1 23.0L52.5 21.9L51.1 20.3L52.6 18.1L56.5 17.7L58.1 17.0L58.2 15.9L62.1 15.7L63.5 17.0L63.1 18.5L66.1 21.0L67.5 24.1L65.2 23.5ZM62.9 86.1L62.6 85.3L64.6 86.7L61.8 88.6L60.4 87.7L60.4 86.4L61.9 86.8L62.9 86.1ZM62.2 59.0L59.0 61.7L54.2 62.8L56.4 60.0L62.2 59.0ZM15.2 113.3L13.3 114.4L14.8 115.3L16.5 115.0L16.9 117.1L17.7 117.7L26.6 116.2L32.8 116.5L35.0 118.1L43.1 119.2L48.7 118.1L49.2 118.7L49.0 123.3L50.0 123.8L55.2 121.5L58.2 121.5L61.5 118.9L59.9 125.8L58.2 126.5L50.8 126.3L28.4 128.6L27.2 128.2L26.4 124.7L21.0 122.9L8.4 120.7L3.0 121.0L1.3 119.4L1.5 113.4L2.4 112.6L3.8 113.9L4.7 113.0L5.2 110.3L6.4 112.8L7.7 113.3L11.2 113.5L12.9 111.9L14.5 111.8L15.2 113.3ZM54.4 41.8L51.3 37.9L51.2 36.2L54.8 35.5L58.0 37.0L58.0 43.1L57.0 43.7L56.6 45.2L54.5 46.7L51.8 43.9L54.4 41.8ZM54.6 77.8L56.0 78.6L51.5 81.5L48.9 81.5L54.6 77.8ZM53.9 -3.5L48.9 -2.7L47.3 -3.4L48.9 -5.0L52.8 -6.0L54.0 -4.5L53.9 -3.5ZM45.2 -10.2L42.5 -12.3L45.1 -13.1L47.7 -10.8L45.2 -10.2ZM45.6 72.3L45.5 75.2L44.6 77.0L42.7 77.9L40.6 74.4L44.2 71.2L45.6 72.3ZM39.2 4.9L38.2 2.7L36.8 4.3L34.1 3.7L34.0 0.0L37.8 -0.1L39.0 1.1L42.5 -0.9L40.5 4.9L39.2 4.9ZM38.7 74.0L37.1 76.4L35.6 76.2L35.0 75.3L35.9 73.4L37.9 72.4L38.7 72.7L38.7 74.0ZM32.7 59.0L37.6 60.2L38.3 60.9L37.5 62.6L36.1 62.3L32.7 59.0ZM26.2 51.7L28.2 51.0L29.6 53.0L31.8 53.2L32.5 56.9L31.9 58.6L26.5 53.3L26.2 51.7ZM27.8 -18.5L27.8 -15.6L25.0 -14.7L22.2 -16.4L22.2 -17.4L24.5 -20.1L26.6 -20.0L27.8 -18.5ZM21.0 28.2L21.5 25.9L23.2 26.9L23.6 28.5L25.6 30.2L22.7 30.8L23.3 29.6L21.0 28.2ZM13.7 34.3L15.3 37.0L15.0 39.0L16.9 45.2L18.8 46.6L23.7 47.6L23.5 50.3L22.6 51.3L18.8 50.3L15.5 47.8L15.0 45.6L11.8 40.9L5.6 40.6L3.3 39.5L2.6 36.7L-5.4 30.4L-10.3 28.6L-12.3 29.5L-13.7 28.7L-7.7 25.3L-4.1 24.5L-1.8 26.4L-0.6 29.2L0.5 30.1L8.3 33.3L13.7 34.3ZM20.2 83.5L21.0 82.6L22.6 82.2L22.5 84.2L18.0 84.9L18.7 82.7L20.2 83.5ZM-12.0 91.8L-8.8 95.3L-10.0 97.8L-12.2 97.1L-12.9 95.9L-13.0 93.4L-12.0 91.8Z", "terr": "", "rivers": {"tigro": ["M342.0 40.0L349.3 37.7L351.7 39.0L353.2 41.2L359.7 41.2L360.7 42.3L360.6 43.4L364.2 45.7L363.0 47.9L365.8 48.7L365.2 51.0L365.7 53.4L365.1 54.0L365.6 54.9L369.1 55.6L371.3 55.0L374.8 54.7L376.6 55.7L378.4 55.1L386.6 57.3L398.5 57.0L400.6 61.1L400.0 64.9L400.8 65.5L404.2 65.2L407.8 67.3L408.5 68.8L410.0 68.9L411.3 70.4L410.9 71.8L411.9 74.6", "M411.9 74.6L413.5 77.0L414.7 76.8L415.3 79.6L414.9 80.1L417.0 81.5L418.7 81.2L420.7 82.8L420.1 83.5L423.1 83.6L422.8 84.5L423.4 85.1L421.8 85.2L420.1 87.5L420.0 88.7L424.0 89.1L425.0 89.6L424.8 90.5L425.5 91.2L428.2 91.5L429.9 95.5L432.1 98.0L433.0 102.1L432.6 103.6L433.3 104.6L432.3 105.0L432.2 106.8", "M432.2 106.8L431.8 106.9L431.7 108.3L432.4 109.3L430.7 110.6L431.3 111.6L430.7 112.9L431.3 116.5L433.4 118.2L433.1 119.8L434.7 120.2L434.1 121.8L438.2 126.2L436.8 128.6L438.1 132.3L440.2 134.2L441.1 138.3L442.2 138.9L443.5 146.7L446.6 150.2L453.6 151.3L457.0 154.0L455.8 157.8L456.6 159.3L455.7 161.7L454.3 162.1L454.0 163.7L455.6 170.2L457.0 170.4L457.9 171.8L457.9 173.3L459.3 174.3L459.8 175.9L460.6 175.8L461.8 177.3L463.4 177.1L463.2 178.4L465.6 178.4L468.4 180.9L470.4 180.4L469.7 181.6L471.3 183.1L474.9 183.4L474.7 185.5L477.4 186.6L478.4 188.5L480.3 188.0L480.6 189.5L483.5 188.8L486.7 190.3", "M432.2 106.8L432.2 106.8L432.3 106.8L432.2 106.8", "M486.7 190.1L489.3 189.1L490.1 187.6L493.2 186.5L494.4 186.8L496.0 188.8L505.6 191.1L507.3 194.0L506.3 195.0L506.7 196.6L506.0 197.7L506.6 199.8L509.7 201.5L510.5 204.4L512.0 206.4L514.9 205.7L515.7 206.6L516.0 210.4L522.2 219.0L522.0 223.9L522.7 224.7L521.9 225.8L522.2 228.0"], "nin": ["M168.8 250.7L165.1 248.3L163.4 248.4L161.8 245.3L160.0 245.4L160.0 244.7L161.0 244.4L160.2 243.7L160.4 240.0L159.8 239.9L160.1 239.0L158.7 235.7L159.1 234.5L158.3 234.5L159.6 232.9L158.4 232.9L159.1 231.8L158.3 231.4L158.9 230.5L158.5 228.9L157.1 226.2L154.3 223.4L153.3 223.5L152.6 222.4L153.1 220.2L151.8 219.7L150.5 217.2", "M166.8 249.4L165.9 245.4L164.9 244.4L166.0 244.2L165.8 243.3L166.4 243.7L166.6 242.5L168.6 240.7L168.6 239.7L169.3 239.9L169.5 237.1L168.3 232.6L169.2 232.2L168.8 231.5L169.2 229.4L172.2 227.1L174.0 223.8L177.0 223.5L177.3 222.3L178.4 221.9L178.0 221.4L178.8 221.1L179.3 218.8L181.3 217.8L182.1 215.2", "M204.6 406.5L204.3 408.9L205.5 412.6L204.1 417.9L206.0 423.8L202.9 426.6L200.0 432.3L198.4 433.9L197.9 437.4L195.4 439.0L193.6 441.2L191.8 440.9L191.0 439.0L189.5 437.9L185.3 439.7L183.6 441.7L182.4 444.9L180.2 446.1L172.8 453.2L171.1 458.9L168.0 462.9L167.5 465.3L165.6 466.9", "M204.6 406.5L204.5 400.3L205.6 395.0L204.6 393.8L205.8 388.7L204.3 383.2L204.7 380.4L203.7 378.1L197.7 373.6L197.5 370.0L196.0 366.9L196.1 365.9L198.4 364.7L200.3 361.1L202.1 360.5L201.3 358.4L202.6 355.3L202.1 352.6L199.6 350.8L198.7 351.9L194.9 352.6L193.6 353.7L192.5 353.3L191.3 354.7L188.0 349.9L186.8 349.8L186.4 351.1L185.8 350.8L185.7 348.9L181.6 344.9L181.3 341.7L180.6 341.0L179.0 341.6L179.2 339.5L177.5 338.9L174.1 332.4L171.3 329.4L169.7 326.0L168.0 325.6L167.2 324.5L166.1 324.9L166.1 323.2L164.4 322.8L162.9 321.2L163.1 320.6L160.3 318.4L160.4 315.4L161.4 312.8L161.1 309.7L160.2 308.4L160.1 303.7L158.1 301.3L158.0 296.5L160.0 293.3L160.1 288.7L161.6 285.4L161.7 283.6L168.5 273.3L168.3 268.4L169.8 265.4L169.5 263.4L170.3 262.3L169.5 260.6L169.9 256.8L168.5 253.7L168.8 250.7", "M149.2 495.1L148.3 493.0L149.9 489.5L149.4 487.4L154.2 486.0L155.0 481.7L157.4 480.0L156.6 478.0L156.9 477.2L163.0 472.7L163.5 471.9L162.8 470.8L165.6 466.9"], "jordan": ["M264.0 180.3L263.5 184.8", "M260.1 220.2L261.4 212.2L263.1 209.1", "M269.8 162.6L265.4 167.8L263.9 173.1L264.0 180.3", "M263.5 184.8L263.6 188.9L262.9 189.9L263.6 190.6L262.8 192.7L263.4 197.1L262.3 201.6L263.1 209.1", "M260.1 220.2L259.7 222.6"], "euph": ["M381.7 141.4L384.1 142.9L385.3 142.8L386.6 142.3L385.7 141.6L386.7 140.9L387.7 141.8L388.3 140.7L391.2 141.6L390.6 140.7L391.1 140.3L391.7 141.5L393.3 141.6L394.7 141.0L394.8 140.2L397.4 140.7L398.8 139.1L400.2 140.3L402.9 140.3L404.3 142.4L406.4 143.9L406.8 145.2L409.0 144.3L409.7 145.4L410.1 143.5L411.0 143.4L412.0 145.0L410.5 146.6L412.1 147.5L411.7 150.1L412.9 151.9L414.4 151.1L415.8 153.0L415.2 155.7L416.3 156.2L417.7 154.8L419.6 155.5L420.2 156.0L419.3 157.2L419.9 158.8L419.2 159.5L422.2 161.6L424.0 164.3L425.7 164.2L426.9 165.2L428.0 164.1L431.2 166.3L433.2 165.7L436.1 166.8L436.3 167.5L437.6 167.0L439.2 168.2L439.5 167.6L441.3 169.2L441.9 168.9L442.1 170.1L443.1 171.3L443.7 171.1L444.2 173.1L445.2 172.3L446.3 173.8L448.8 174.1L448.1 174.4L450.7 176.9L451.1 179.4L452.8 180.8L453.6 182.8L452.1 188.6L453.7 191.3L453.6 192.7L455.0 196.1L455.1 200.1L457.7 204.7L458.1 211.8L464.2 216.6L465.9 216.0L467.7 217.6L472.0 217.6L473.5 218.3L474.3 220.2", "M474.3 220.2L478.7 220.9L479.3 220.7", "M474.3 220.2L474.3 220.2L474.2 220.2L474.3 220.2", "M479.2 220.7L479.4 220.7L480.7 221.2L481.5 223.3L484.1 224.4L491.8 225.3L493.2 226.7L496.4 227.4L502.1 231.4L507.2 229.5L512.9 229.0L519.2 229.8L522.2 228.1L522.9 229.3", "M333.1 30.1L334.1 28.6L333.3 27.8L333.5 25.9L332.5 23.4", "M326.6 32.0L326.4 33.2L324.8 34.0L324.0 35.7L325.2 37.9L331.4 40.1L334.0 39.6L337.2 42.4L339.8 41.9", "M337.8 53.3L337.7 55.1L335.8 56.1L337.2 55.8L337.4 56.8L335.8 57.4L336.5 58.0L333.8 58.5L335.3 59.6L330.4 60.3L327.2 63.5L323.5 63.7", "M391.8 -4.6L387.9 0.5L379.0 2.0L370.2 1.2L363.5 2.5L363.1 3.7L365.7 6.9L364.3 8.3L364.0 10.3L362.2 11.2L348.0 7.6L344.9 9.4L335.3 10.6L331.9 12.7L328.8 12.8L324.2 15.2L329.9 21.0L331.9 21.2L332.5 23.4", "M333.1 30.1L331.1 31.4L330.2 30.9L329.9 31.8L326.6 32.0", "M339.8 41.9L341.3 43.0L340.7 45.9L343.0 45.6L343.8 46.9L343.1 49.2L339.8 50.8L339.1 52.7L337.8 53.3", "M323.5 63.7L320.9 64.6L320.3 65.7L318.4 64.6L316.1 64.9L313.1 68.4L313.5 74.5L315.9 74.9L315.6 76.2L317.2 79.2L316.9 80.3", "M328.6 105.0L326.4 105.1L322.9 103.7L320.2 102.2L318.2 100.2L317.7 98.0L320.5 94.8L320.4 92.9", "M316.9 80.3L317.8 83.5L321.0 85.1L322.8 88.1L322.0 89.8L320.8 90.4L320.4 92.9", "M328.6 105.0L332.1 105.4L332.9 104.5L332.6 103.8L334.1 103.3L338.9 103.3L340.1 104.5L344.4 105.9L346.8 105.4L347.3 106.6L351.1 106.8L351.2 107.6L351.8 106.8L354.4 108.4L354.9 107.8L355.8 108.3L356.3 111.1L358.2 113.5L358.9 113.4L361.3 115.2L362.2 117.5L363.7 118.6L365.1 119.6L365.8 119.1L365.5 120.2L366.4 119.8L369.1 121.6L368.7 122.2L369.4 124.8L370.3 125.2L369.7 126.1L372.3 128.0L372.7 129.9L373.6 129.9L373.9 132.1L376.7 134.1L377.5 133.8L378.1 134.6L377.6 135.3L378.3 135.8L379.0 135.3L380.2 136.6L380.3 140.4L381.7 141.4"], "satarap": ["M522.9 229.3L526.2 233.9L528.6 235.0L529.2 239.0L531.8 241.5L537.4 242.5L538.9 245.6L541.2 245.9L543.5 248.7L542.9 250.2L544.4 253.8L546.1 254.9"]}, "main": ["nin", "euph", "tigro"], "pl": {"memphit": [169.1, 257.7], "ghiza": [166.5, 254.4], "theb": [199.6, 363.0], "heliopolit": [170.4, 250.6], "akhetaton": [161.5, 313.5], "babilon": [456.4, 189.4], "ur": [493.1, 229.5], "uruc": [483.1, 220.4], "nippo": [474.1, 199.8], "lagat": [499.6, 218.1], "gierico": [260.5, 206.4], "dtrunghai": [87.3, 147.2], "biendo": [298.9, 416.4], "vinhbatu": [569.5, 297.0], "bienden": [240.0, -63.5], "nin": [176.7, 317.3], "xahara": [76.4, 380.8], "arap": [403.6, 355.4]}},pl=M.pl;
function P(lon,lat){return VE.P(M,lon,lat)}
var AC="#c98a1a",LH="#2e8a6a",CAT="#f3dfae";

/* ---------- vài kí hiệu tượng hình (tự vẽ, không chép bản gốc) ---------- */
function kyHieu(k,x,y,s,c){c=c||"#3a2a1a";var r='<g transform="translate('+x+' '+y+') scale('+(s||1)+')" fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">';
  if(k==="mat")r+='<path d="M-12 0 Q0 -10 12 0 Q0 8 -12 0Z"/><circle r="3" fill="'+c+'"/><path d="M-2 6 q-2 8 -8 10 M4 6 q4 6 10 4"/>';
  else if(k==="chim")r+='<path d="M-10 8 Q-12 -6 0 -8 Q8 -10 10 -4 L14 -4 L10 0 Q8 10 -10 8Z"/><circle cx="4" cy="-5" r="1.4" fill="'+c+'"/><path d="M-4 8 v6 M2 8 v6"/>';
  else if(k==="song")r+='<path d="M-14 -4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 M-14 6 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4"/>';
  else if(k==="lau")r+='<path d="M0 12 V-10 M0 -10 q-8 -2 -8 -8 M0 -10 q8 -2 8 -8 M0 -4 q-6 0 -8 -4 M0 -4 q6 0 8 -4"/>';
  else if(k==="ankh")r+='<ellipse cy="-8" rx="5" ry="6"/><path d="M0 -2 V14 M-8 2 H8"/>';
  else if(k==="mattroi")r+='<circle r="7"/><circle r="1.6" fill="'+c+'"/>';
  else if(k==="ran")r+='<path d="M-12 6 q4 -8 8 0 q4 8 8 0 q4 -8 8 -4"/><circle cx="12" cy="-4" r="1.5" fill="'+c+'"/>';
  return r+'</g>'}
function nem(x,y,r,c){return '<path d="M'+x+' '+y+' l8 3 l-8 3 z M'+x+' '+(y+3)+' h-'+(r||10)+'" fill="'+(c||"#5a3a1a")+'" stroke="'+(c||"#5a3a1a")+'" stroke-width="1.6"/>'}
function nguoiAC(x,y,o){o=o||{};return VE.nguoi(x,y,Object.assign({toc:"dai",da:"#b8743e",ao:"#f6f1e4",quan:"#f6f1e4"},o))}

/* ---------- Hai loại chữ cổ ---------- */
function haiChu(){
  var g=U("hc"),s='<defs><linearGradient id="'+g+'gi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4e3b4"/><stop offset="1" stop-color="#dcc286"/></linearGradient><linearGradient id="'+g+'dat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a37a"/><stop offset="1" stop-color="#9c7650"/></linearGradient></defs><rect width="500" height="300" fill="#fbf6ec"/>';
  // cuộn giấy pa-pi-rút
  s+='<g transform="translate(20 40)"><rect width="220" height="200" fill="url(#'+g+'gi)" stroke="#a8874a" stroke-width="2"/>';
  for(var i=0;i<14;i++)s+='<path d="M'+(i*16)+' 0 v200" stroke="#e8d39c" stroke-width="1"/>';
  var ks=["chim","mat","song","lau","ankh","mattroi","ran","chim","lau","mat","song","ankh"];
  ks.forEach(function(k,i){s+=kyHieu(k,40+(i%4)*48,40+Math.floor(i/4)*60,1.1,i%3?"#3a2a1a":"#9a2a1a")});
  s+='<rect x="-6" y="-6" width="12" height="212" rx="6" fill="#b88a4a"/><rect x="214" y="-6" width="12" height="212" rx="6" fill="#b88a4a"/></g>';
  // tấm đất sét
  s+='<g transform="translate(290 50)"><path d="M0 10 Q0 0 12 0 H178 Q190 0 190 12 V172 Q190 184 178 184 H12 Q0 184 0 172Z" fill="url(#'+g+'dat)" stroke="#6e4a2a" stroke-width="2"/>';
  for(var r=0;r<7;r++){for(var c=0;c<7;c++){var xx=20+c*24+(r%2)*6,yy=22+r*23;if((r*7+c)%5===3)continue;s+=nem(xx,yy,(r+c)%3===0?14:8)}}
  s+='</g>';
  s+=T(130,268,"Chữ tượng hình (Ai Cập)",{s:14,b:800,c:AC})+T(130,288,"vẽ trên giấy pa-pi-rút",{s:12})+T(385,268,"Chữ hình nêm (Lưỡng Hà)",{s:14,b:800,c:LH})+T(385,288,"khắc trên đất sét ướt",{s:12});
  s+=T(250,24,"Hai loại chữ cổ nhất thế giới (Bông vẽ mô phỏng)",{s:14,b:800,c:"#5c3a14",disp:1});
  return wrap("0 0 500 300","Chữ tượng hình và chữ hình nêm (tự vẽ, mô phỏng)",s);
}

/* ---------- Sông Nin: tặng phẩm ---------- */
function songNin(){
  var g=U("sn"),s='<defs>'+sky(g+"sk","#ffe2a8","#fff7e6")+'</defs><rect width="500" height="320" fill="url(#'+g+'sk)"/>';
  s+='<circle cx="420" cy="60" r="30" fill="#ffd23f"/>';
  s+='<rect y="120" width="500" height="200" fill="'+CAT+'"/>';
  for(var i=0;i<10;i++)s+='<path d="M'+(i*55)+' '+(140+(i%3)*12)+' q14 -6 28 0" stroke="#e0c78a" stroke-width="2" fill="none"/>';
  // dải phù sa xanh hai bên sông
  s+='<path d="M170 120 Q210 220 160 320 H360 Q300 220 330 120Z" fill="#7fb85a"/>';
  s+='<path d="M215 120 Q250 220 215 320 H290 Q265 220 285 120Z" fill="#4d9ad6"/>';
  s+='<g class="a-ripple"><path d="M238 170 q6 -4 12 0 M228 240 q6 -4 12 0 M242 290 q6 -4 12 0" stroke="#e6f4fc" stroke-width="2" fill="none"/></g>';
  for(i=0;i<5;i++){s+='<g transform="translate('+(180+(i%2)*120+(i>2?20:0))+' '+(150+i*32)+')"><path d="M0 0 v-22" stroke="#7a5a2a" stroke-width="3"/><path d="M0 -22 q-12 -2 -16 6 M0 -22 q12 -2 16 6 M0 -22 q-6 -10 -14 -12 M0 -22 q6 -10 14 -12" stroke="#2e7d3a" stroke-width="3" fill="none"/></g>'}
  s+='<g class="a-bob">'+VE.thuyen(250,200,.45,{mau:"#8a5a28",buom:"#fff8e6"})+'</g>';
  s+='<g transform="translate(70 120)"><path d="M-40 0 L0 -60 L40 0Z" fill="#e6c27a" stroke="#a8874a"/><path d="M0 -60 L40 0 L14 0Z" fill="#c9a35a"/></g>';
  s+='<g transform="translate(400 240)"><rect x="-80" y="-30" width="160" height="60" rx="10" fill="#fff" stroke="'+AC+'" stroke-width="2"/>'+T(0,-6,"Sông Nin",{s:16,b:800,c:"#1f5f9e",disp:1})+T(0,14,"dài khoảng 6 400 km",{s:12,b:700})+'</g>';
  s+=T(250,26,"Ai Cập là “tặng phẩm của sông Nin”",{s:16,b:800,c:"#8a4a0a",disp:1});
  s+=bong(120,280,.32,"a-bob");
  return wrap("0 0 500 320","Sông Nin chảy qua sa mạc, hai bên là dải đất phù sa (tự vẽ)",s);
}

/* ---------- Người Ai Cập cày ruộng ---------- */
function canhTac(){
  var s='<rect width="500" height="300" fill="#f1d58e"/>';
  s+='<rect x="10" y="10" width="480" height="280" fill="none" stroke="#a8742a" stroke-width="6"/>';
  for(var i=0;i<30;i++)s+='<path d="M'+(14+i*16)+' 16 v20" stroke="#c89a4a" stroke-width="3"/>';
  s+='<rect y="210" width="500" height="80" fill="#c9a45a"/>';
  for(i=0;i<8;i++)s+='<path d="M'+(30+i*60)+' 230 q20 -10 40 0" stroke="#a8742a" stroke-width="3" fill="none"/>';
  // bò kéo cày
  s+='<g transform="translate(360 168)"><ellipse rx="54" ry="24" fill="#fbf6ec" stroke="#3a2a1a" stroke-width="2"/><circle cx="-20" cy="-6" r="8" fill="#3a2a1a"/><circle cx="16" cy="6" r="10" fill="#3a2a1a"/><circle cx="58" cy="-14" r="14" fill="#fbf6ec" stroke="#3a2a1a" stroke-width="2"/><path d="M52 -26 q-8 -20 6 -26 M64 -26 q10 -18 -2 -26" stroke="#3a2a1a" stroke-width="3" fill="none"/><path d="M-40 18 v26 M-24 20 v24 M26 20 v24 M42 18 v26" stroke="#3a2a1a" stroke-width="6"/></g>';
  s+='<path d="M200 200 L300 176" stroke="#7a4a1a" stroke-width="4"/><path d="M200 200 L210 214 L190 214Z" fill="#7a4a1a"/>';
  s+=nguoiAC(190,168,{s:1.1,tay:"cam"})+nguoiAC(100,168,{s:1.05,tay:"chi",vay:1});
  s+='<g class="a-drop">';for(i=0;i<5;i++)s+='<circle cx="'+(124+i*5)+'" cy="'+(160+i*10)+'" r="2" fill="#7a5a2a"/>';s+='</g>';
  s+=T(250,272,"Biết dùng cày và sức kéo của bò từ khoảng 6 000 năm trước",{s:13,b:800,c:"#5c3a14"});
  return wrap("0 0 500 300","Người Ai Cập cổ đại cày ruộng, gieo hạt (tự vẽ)",s);
}

/* ---------- Lưỡng Hà: đất giữa hai dòng sông ---------- */
function haiSong(){
  var g=U("hs"),s='<defs>'+sky(g+"sk","#d9eefc","#fbf8ee")+'</defs><rect width="500" height="300" fill="url(#'+g+'sk)"/>';
  s+=VE.nui(60,110,180,70,"#c9d6e2")+VE.nui(170,110,160,60,"#b6c6d6")+'<path d="M36 72 l24 -32 l24 32z M146 82 l24 -32 l24 32z" fill="#fff"/>';
  s+='<rect y="106" width="500" height="194" fill="#d9c58a"/>';
  s+='<path d="M90 106 Q150 180 260 210 Q380 240 500 280" stroke="#4d9ad6" stroke-width="16" fill="none"/>';
  s+='<path d="M180 106 Q260 150 330 170 Q420 196 500 250" stroke="#4d9ad6" stroke-width="12" fill="none"/>';
  // ruộng lúa mì giữa hai sông
  for(var i=0;i<9;i++)s+='<g transform="translate('+(250+i*22)+' '+(196+i*5)+') scale(.7)">'+VE.lua(0,0,1)+'</g>';
  s+=T(110,170,"Sông Ơ-phơ-rát",{s:13,b:800,c:"#1f5f9e",halo:1,rot:30})+T(300,140,"Sông Ti-gơ-rơ",{s:13,b:800,c:"#1f5f9e",halo:1,rot:20});
  s+='<g transform="translate(110 250)"><rect x="-90" y="-26" width="180" height="52" rx="10" fill="#fff" stroke="'+LH+'" stroke-width="2"/>'+T(0,-4,"Lưỡng Hà",{s:16,b:800,c:LH,disp:1})+T(0,15,"= vùng đất giữa hai sông",{s:12,b:700})+'</g>';
  s+=T(330,40,"Mùa xuân băng tuyết tan,",{s:13,b:700,i:1,c:"#5c3a14"})+T(330,58,"nước dâng, để lại phù sa",{s:13,b:700,i:1,c:"#5c3a14"});
  s+=bong(440,120,.3,"a-bob");
  return wrap("0 0 500 300","Lưỡng Hà, vùng đất giữa sông Ơ-phơ-rát và Ti-gơ-rơ (tự vẽ)",s);
}

/* ---------- Vua: pha-ra-ông và en-xi ---------- */
function haiVua(){
  var s='<rect width="500" height="320" fill="#fff8ec"/>';
  s+=card(20,40,220,230,"#fff3d6",AC)+card(260,40,220,230,"#e4f4ec",LH);
  // pha-ra-ông
  s+='<g transform="translate(130 196)">'+VE.nguoi(0,0,{s:1.6,da:"#b8743e",ao:"#f6f1e4",quan:"#f6f1e4",toc:"bui",tay:"cam",cam:'<path d="M20 -6 q6 -20 -4 -26" stroke="#e3b31a" stroke-width="3" fill="none"/>'})+'<path d="M-18 -40 L-14 -78 L0 -90 L14 -78 L18 -40 Q0 -34 -18 -40Z" fill="#2f5fb8" stroke="#1f3f7a" stroke-width="2"/><path d="M-12 -70 h24 M-14 -56 h28" stroke="#e3b31a" stroke-width="3"/><path d="M-4 -86 l4 -8 l4 8" fill="#e3b31a"/></g>';
  // en-xi
  s+='<g transform="translate(370 196)">'+VE.nguoi(0,0,{s:1.6,da:"#c58a5a",ao:"#3a7a6a",quan:"#3a7a6a",toc:"bui",tay:"chi"})+'<path d="M-16 -44 h32 l-4 -12 h-24z" fill="#e3b31a"/><path d="M-10 -22 q10 18 20 0 v14 q-10 12 -20 0z" fill="#2b2340"/></g>';
  s+=T(130,66,"Pha-ra-ông",{s:17,b:800,c:AC,disp:1})+T(130,84,"“kẻ ngự trong cung điện”",{s:12,i:1})+T(130,256,"Vua Ai Cập",{s:13,b:800});
  s+=T(370,66,"En-xi",{s:17,b:800,c:LH,disp:1})+T(370,84,"“người đứng đầu”",{s:12,i:1})+T(370,256,"Vua Lưỡng Hà",{s:13,b:800});
  s+=T(250,26,"Vua đứng đầu và có toàn quyền",{s:16,b:800,c:"#5c2a0a",disp:1});
  s+=T(250,302,"Nhà nước quân chủ chuyên chế",{s:14,b:800,c:"#8a1f12"});
  return wrap("0 0 500 320","Pha-ra-ông và en-xi, vua của Ai Cập và Lưỡng Hà (tự vẽ)",s);
}

/* ---------- Bánh xe ---------- */
function banhXe(){
  var s='<rect width="480" height="280" fill="#e9dcc4"/><rect x="14" y="14" width="452" height="252" rx="8" fill="#d9c7a2" stroke="#a8906a" stroke-width="3"/>';
  for(var i=0;i<16;i++)s+=nem(40+i*26,36,8,"#8a7454");
  s+='<g transform="translate(230 170)"><path d="M-80 -40 h110 v30 h-110z" fill="#c2ab84" stroke="#6e5a3a" stroke-width="2"/>';
  s+=VE.nguoi(-40,-40,{s:1,da:"#c2ab84",ao:"#b29a72",toc:"bui",tay:"chi"});
  s+='<g transform="translate(-40 20)"><g class="a-spin-slow"><circle r="36" fill="none" stroke="#6e5a3a" stroke-width="7"/>';
  for(i=0;i<8;i++)s+='<path d="M0 0 L'+(Math.cos(i*Math.PI/4)*34).toFixed(1)+' '+(Math.sin(i*Math.PI/4)*34).toFixed(1)+'" stroke="#6e5a3a" stroke-width="4"/>';
  s+='<circle r="7" fill="#6e5a3a"/></g></g>';
  s+='<path d="M30 -24 H110" stroke="#6e5a3a" stroke-width="4"/>';
  s+='<g transform="translate(140 -6)"><path d="M-30 14 l-4 44 M-16 16 l4 42 M18 16 l-4 42 M30 12 l6 46" stroke="#6e5a3a" stroke-width="7" stroke-linecap="round"/><path d="M-36 -2 q-18 6 -16 34" stroke="#6e5a3a" stroke-width="5" fill="none" stroke-linecap="round"/>'+
    '<ellipse rx="42" ry="20" fill="#c2ab84" stroke="#6e5a3a" stroke-width="2.5"/><path d="M26 -10 L44 -46 L60 -44 L42 -2Z" fill="#c2ab84" stroke="#6e5a3a" stroke-width="2.5" stroke-linejoin="round"/>'+
    '<path d="M28 -14 L44 -48" stroke="#6e5a3a" stroke-width="5" stroke-dasharray="3 3"/><g transform="translate(64 -44) rotate(28)"><ellipse rx="17" ry="9" fill="#c2ab84" stroke="#6e5a3a" stroke-width="2.5"/><circle cx="2" cy="-2" r="2" fill="#3a2a1a"/></g>'+
    '<path d="M50 -52 l-4 -16 l9 11Z M58 -52 l2 -16 l5 13Z" fill="#c2ab84" stroke="#6e5a3a" stroke-width="2" stroke-linejoin="round"/><path d="M40 -32 q14 6 30 -6" stroke="#8a3a1a" stroke-width="2.5" fill="none"/></g></g>';
  s+=T(240,256,"Điêu khắc Lưỡng Hà có xe ngựa bánh xe (Bông vẽ mô phỏng)",{s:12.5,b:800,c:"#4a3a22"});
  return wrap("0 0 480 280","Phù điêu xe có bánh xe của người Lưỡng Hà (tự vẽ, mô phỏng)",s);
}

/* ---------- Toán học và lịch ---------- */
function toanLich(){
  var s='<rect width="500" height="300" fill="#fffaf0"/>';
  s+=card(14,40,230,220,"#fff3d6",AC)+card(256,40,230,220,"#e4f4ec",LH);
  s+=T(129,66,"Ai Cập: hệ đếm 10",{s:15,b:800,c:AC});
  // kí hiệu số tự vẽ: 1 vạch, 10 vòm, 100 cuộn dây
  s+='<g stroke="#3a2a1a" stroke-width="3" fill="none" stroke-linecap="round"><path d="M50 100 v24"/><path d="M110 124 v-14 q12 -18 24 0 v14"/><path d="M190 112 m-10 0 a10 10 0 1 1 10 10 q-16 0 -18 -14"/></g>';
  s+=T(50,146,"1",{s:13,b:800})+T(122,146,"10",{s:13,b:800})+T(186,146,"100",{s:13,b:800});
  s+='<g stroke="#3a2a1a" stroke-width="3" fill="none" stroke-linecap="round"><path d="M60 200 v-14 q12 -18 24 0 v14 M92 200 v-14 q12 -18 24 0 v14"/><path d="M130 176 v24 M140 176 v24 M150 176 v24"/></g>';
  s+=T(105,226,"= 23",{s:15,b:800,c:"#8a1f12"})+T(129,248,"(hai kí hiệu 10, ba vạch 1)",{s:11,i:1});
  s+=T(371,66,"Lưỡng Hà: hệ đếm 60",{s:15,b:800,c:LH});
  s+='<g transform="translate(330 160)"><circle r="46" fill="#fff" stroke="#2b2340" stroke-width="3"/>';
  for(var i=0;i<60;i++){var a=i*Math.PI/30,l=i%5?4:9;s+='<path d="M'+(Math.cos(a)*(46-l)).toFixed(1)+' '+(Math.sin(a)*(46-l)).toFixed(1)+' L'+(Math.cos(a)*44).toFixed(1)+' '+(Math.sin(a)*44).toFixed(1)+'" stroke="#2b2340" stroke-width="'+(i%5?1:2)+'"/>'}
  s+='<g class="a-spin"><path d="M0 0 V-36" stroke="#c8342b" stroke-width="2.5"/></g><path d="M0 0 L22 -10" stroke="#2b2340" stroke-width="4"/></g>';
  s+=T(430,140,"1 giờ",{s:12,b:700})+T(430,156,"= 60 phút",{s:12,b:700})+T(430,180,"1 phút",{s:12,b:700})+T(430,196,"= 60 giây",{s:12,b:700});
  s+=T(371,240,"Ngày nay vẫn dùng!",{s:12,b:800,c:"#8a1f12"});
  s+=T(250,26,"Toán học: hai cách đếm khác nhau",{s:16,b:800,c:"#5c2a0a",disp:1});
  s+=T(250,288,"Họ còn làm lịch: một năm 12 tháng, mỗi tháng 29 hoặc 30 ngày",{s:12.5,b:800,c:"#2b2340"});
  return wrap("0 0 500 300","Hệ đếm 10 của Ai Cập và hệ đếm 60 của Lưỡng Hà (tự vẽ)",s);
}

/* ---------- Kim tự tháp và tượng Nhân sư ---------- */
function kimTuThap(){
  var g=U("kt"),s='<defs>'+sky(g+"sk","#7fc4ef","#d8f0ff")+'<linearGradient id="'+g+'da" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8c98a"/><stop offset="1" stop-color="#b8904a"/></linearGradient></defs><rect width="520" height="320" fill="url(#'+g+'sk)"/>';
  s+='<rect y="230" width="520" height="90" fill="#e8cf96"/>';
  s+='<path d="M60 232 L170 90 L280 232Z" fill="#e2c07e"/><path d="M170 90 L280 232 L200 232Z" fill="#b8904a"/>';
  for(var i=1;i<9;i++){var y=90+i*16;s+='<path d="M'+(170-(y-90)*.775)+' '+y+' H'+(170+(y-90)*.775)+'" stroke="#c9a462" stroke-width="1"/>'}
  s+='<path d="M250 232 L320 140 L390 232Z" fill="#e2c07e"/><path d="M320 140 L390 232 L340 232Z" fill="#b8904a"/>';
  // tượng nhân sư (tự vẽ)
  s+='<g transform="translate(420 236)"><path d="M-110 0 V-30 Q-110 -44 -90 -46 H-30 V0Z" fill="url(#'+g+'da)" stroke="#8a6a32" stroke-width="2"/>';
  s+='<path d="M-30 0 V-70 Q-30 -96 -6 -100 Q24 -100 26 -72 L28 -40 Q20 -30 6 -32 L4 0Z" fill="url(#'+g+'da)" stroke="#8a6a32" stroke-width="2"/>';
  s+='<path d="M-34 -78 Q-40 -50 -30 -34 M18 -80 Q34 -56 26 -34" stroke="#8a6a32" stroke-width="3" fill="none"/><path d="M-30 -66 h54 M-30 -56 h54" stroke="#c9a462"/><circle cx="12" cy="-70" r="2.4" fill="#5a4a22"/><path d="M14 -52 q6 2 10 -2" stroke="#5a4a22" fill="none"/>';
  s+='<path d="M-100 0 h30 M-60 0 h20" stroke="#8a6a32" stroke-width="8"/></g>';
  s+='<g class="a-bob">'+bong(60,280,.3,"")+'</g>';
  s+='<g transform="translate(130 36)"><rect x="-110" y="-20" width="220" height="40" rx="10" fill="#fff" stroke="#8a6a32" stroke-width="2"/>'+T(0,6,"Kim tự tháp Kê-ốp cao 147 m",{s:13.5,b:800,c:"#5c3a14"})+'</g>';
  s+=T(400,30,"Tượng Nhân sư",{s:14,b:800,c:"#5c3a14",halo:1});
  s+=T(260,306,"Kì quan của thế giới cổ đại (Bông vẽ mô phỏng)",{s:12.5,b:800,c:"#5c3a14"});
  return wrap("0 0 520 320","Kim tự tháp và tượng Nhân sư ở Ai Cập (tự vẽ, mô phỏng)",s);
}

/* ---------- Vườn treo Ba-bi-lon ---------- */
function vuonTreo(){
  var g=U("vt"),s='<defs>'+sky(g+"sk","#ffd9a8","#fff6e6")+'</defs><rect width="500" height="320" fill="url(#'+g+'sk)"/><g class="a-drift">'+may(90,50,.7)+'</g>';
  s+='<rect y="260" width="500" height="60" fill="#8cc3e8"/>';
  for(var k=0;k<4;k++){var w=360-k*70,x=250-w/2,y=250-k*46;
    s+='<rect x="'+x+'" y="'+(y-40)+'" width="'+w+'" height="40" fill="#d9a86a" stroke="#8a5a28" stroke-width="2"/>';
    for(var c=0;c<Math.floor(w/30);c++)s+='<path d="M'+(x+12+c*30)+' '+(y-4)+' v-26 q6 -8 12 0 v26" fill="#8a5a28" opacity=".55"/>';
    for(c=0;c<Math.floor(w/22);c++)s+='<g transform="translate('+(x+10+c*22)+' '+(y-40)+')"><g class="a-sway" style="animation-delay:-'+((c+k)%5*.3)+'s;transform-origin:0 0"><path d="M0 0 q-4 14 0 26" stroke="#3d8a4a" stroke-width="3" fill="none"/><circle r="9" fill="'+(c%2?"#4f9a5a":"#3d8a4a")+'"/></g></g>';
  }
  s+='<g transform="translate(250 56)"><path d="M0 0 v-20" stroke="#5a3a1a" stroke-width="4"/><circle cy="-30" r="16" fill="#3d8a4a"/></g>';
  s+=T(250,300,"Vườn treo Ba-bi-lon (Bông vẽ minh hoạ)",{s:14,b:800,c:"#1f4f7a"});
  s+=bong(450,240,.3,"a-bob");
  return wrap("0 0 500 320","Vườn treo Ba-bi-lon, nhiều tầng cây xanh (tự vẽ)",s);
}

function onTap(){
  var s='<rect width="400" height="300" fill="#fbefd6"/><rect y="220" width="400" height="80" fill="#e8cf96"/>';
  s+='<path d="M30 222 L90 140 L150 222Z" fill="#e2c07e"/><path d="M260 222 L320 150 L380 222Z" fill="#e2c07e"/>';
  s+=bong(200,150,.8,"a-bob")+T(200,40,"Giỏi như người Ai Cập!",{s:22,b:800,c:"#8a4a0a",disp:1});
  return wrap("0 0 400 300","Bông chúc mừng (tự vẽ)",s);
}

/* ---------- Lược đồ ---------- */
var VAC=[[29.8,31.3],[32.3,31.4],[34.2,31.4],[35.3,33.3],[36.2,35.2],[36.9,34.5],[36.0,31.8],[35.0,29.6],[33.2,28.0],[32.9,26.0],[33.6,24.0],[33.3,21.6],[32.4,21.6],[32.2,24.0],[31.4,26.6],[30.5,28.5],[30.5,30.2]].map(function(q){return P(q[0],q[1])});
var VLH=[[38.4,37.0],[40.5,37.5],[43.0,37.4],[45.4,35.9],[46.9,33.6],[48.4,31.0],[48.0,29.9],[46.4,30.0],[44.4,31.1],[42.4,33.1],[40.0,34.5],[38.2,35.8]].map(function(q){return P(q[0],q[1])});
function poly(a,f,st){return '<path d="M'+a.map(function(p){return p.join(" ")}).join(" L")+'Z" fill="'+f+'" opacity=".6" stroke="'+st+'" stroke-width="2" stroke-dasharray="7 4"/>'}
var CFG={terr:false,
  deco:function(g,M){return poly(VAC,"#f4b08a","#c86a3a")+poly(VLH,"#9fd6b4",LH)},
  labels:function(M,T){var p=M.pl,s="";
    s+=T(p.dtrunghai[0],p.dtrunghai[1],"ĐỊA TRUNG HẢI",{s:14,b:800,c:"#1f5f9e",ls:2,halo:1});
    s+=T(p.biendo[0],p.biendo[1],"Biển Đỏ",{s:13,b:800,c:"#1f5f9e",i:1,halo:1,rot:55});
    s+=T(p.vinhbatu[0]-10,p.vinhbatu[1],"Vịnh Ba Tư",{s:12,b:800,c:"#1f5f9e",i:1,halo:1,a:"end",rot:30});
    s+=T(80,440,"CHÂU PHI",{s:13,b:800,c:"#8a6a32",ls:2,halo:1})+T(p.arap[0],p.arap[1],"Bán đảo A-rập",{s:13,b:800,c:"#8a6a32",halo:1});
    s+=T(96,372,"AI CẬP",{s:16,b:800,c:"#a04a1a",ls:2,halo:1});
    var l=P(42.6,35.0);s+=T(l[0],l[1],"LƯỠNG HÀ",{s:16,b:800,c:LH,ls:2,halo:1,rot:-35});
    var n=P(32.6,24.6);s+=T(n[0]+10,n[1],"Sông Nin",{s:12,b:800,c:"#1f5f9e",i:1,halo:1,a:"start"});
    var e=P(41.6,34.2);s+=T(e[0]-6,e[1]+16,"Sông Ơ-phơ-rát",{s:12,b:800,c:"#1f5f9e",i:1,halo:1,a:"end",rot:-30});
    var t=P(44.0,35.2);s+=T(t[0]+6,t[1]-10,"Sông Ti-gơ-rơ",{s:12,b:800,c:"#1f5f9e",i:1,halo:1,a:"start",rot:-40});
    [["memphit","Mem-phít","end",-8,8],["ghiza","Ghi-za","end",-8,-9],["theb","The-bơ","start",8,4],["akhetaton","A-khe-ta-tông","end",-8,4],["babilon","Ba-bi-lon","end",-8,0],["ur","U-rơ","start",8,8],["uruc","U-rúc","end",-8,6],["gierico","Gie-ri-cho","end",-8,4]].forEach(function(c){var q=p[c[0]];s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="4.5" fill="#e0322a" stroke="#fff" stroke-width="1.2"/>'+T(q[0]+c[3],q[1]+c[4],c[1],{s:11.5,b:800,a:c[2],halo:1})});
    s+=VE.legend(386,382,Object.assign([['<path d="M-8 -6 h16 v12 h-16z" fill="#f4b08a" stroke="#c86a3a" stroke-dasharray="3 2"/>',"Ai Cập (Tân vương quốc)"],['<path d="M-8 -6 h16 v12 h-16z" fill="#9fd6b4" stroke="'+LH+'" stroke-dasharray="3 2"/>',"Lưỡng Hà (thời Ba-bi-lon)"],['<circle r="4.5" fill="#e0322a"/>',"Thành phố cổ"]],{w:200}));
    return s}};
function bando(mode,extra){return VE.banDo(M,CFG,mode,extra)}
var ILL={haiChu:haiChu,songNin:songNin,canhTac:canhTac,haiSong:haiSong,haiVua:haiVua,banhXe:banhXe,toanLich:toanLich,kimTuThap:kimTuThap,vuonTreo:vuonTreo,onTap:onTap,banDo:function(){return bando("full")}};

dangKyBai({
 id:"bai-07",so:7,ten:"Ai Cập và Lưỡng Hà cổ đại",ill:ILL,
 hoc:[
  {t:"Những dòng chữ bí ẩn",say:"Nhìn hai kiểu chữ này nhé! Một kiểu <b>vẽ hình</b>, một kiểu <b>khắc như cái nêm</b>. Đó là chữ của người <b>Ai Cập</b> và <b>Lưỡng Hà</b> hơn 5 000 năm trước!",
   html:'<p>Học xong bài này, con sẽ:</p><ul><li>Biết <b>sông ngòi, đất đai</b> giúp văn minh Ai Cập, Lưỡng Hà ra đời như thế nào.</li><li>Kể được quá trình <b>lập nhà nước</b> của người Ai Cập và Lưỡng Hà.</li><li>Kể tên các <b>thành tựu văn hoá</b> chủ yếu của họ.</li></ul>',
   fig:function(ph){return ph("haiChu","<b>Chữ tượng hình</b> và <b>chữ hình nêm</b> (Bông vẽ mô phỏng).")}},
  {t:"1. Tặng phẩm của những dòng sông",say:"<b>Ai Cập</b> ở Đông Bắc châu Phi, có <b>sông Nin</b>. <b>Lưỡng Hà</b> là vùng đất giữa hai sông <b>Ơ-phơ-rát</b> và <b>Ti-gơ-rơ</b> ở Tây Nam Á.",
   html:'<ul><li>Sông Nin dài khoảng <span class="num">6 400 km</span>, đoạn chảy qua Ai Cập dài 700 km. Sông bồi đắp một dải đất phù sa màu mỡ, có chỗ dày tới 10 m, và mang nước tưới cho cây trồng.</li><li>Một nhà sử học Hy Lạp gọi Ai Cập là <b>“tặng phẩm của sông Nin”</b>.</li><li>Ở Lưỡng Hà, mùa xuân nước hai sông dâng cao, để lại phù sa màu mỡ cho vùng hạ lưu.</li></ul>',
   fig:function(ph){return ph("songNin","<b>Sông Nin</b> giữa sa mạc (Bông vẽ).")+ph("haiSong","<b>Lưỡng Hà</b>, đất giữa hai dòng sông (Bông vẽ).")}},
  {t:"Lược đồ Ai Cập và Lưỡng Hà",say:"Con tìm <b>sông Nin</b>, rồi tìm <b>hai con sông</b> của Lưỡng Hà đổ ra <b>vịnh Ba Tư</b> nhé!",
   html:'<ul><li><b>Ai Cập</b>: dải đất hẹp dọc sông Nin, các thành phố cổ như Mem-phít, The-bơ.</li><li><b>Lưỡng Hà</b>: giữa sông Ơ-phơ-rát và Ti-gơ-rơ, có thành Ba-bi-lon, U-rơ, U-rúc.</li><li>Hai vùng đều nằm gần <b>Địa Trung Hải</b>, ở hai bên bán đảo A-rập.</li></ul>',
   fig:function(ph){return ph("banDo","<b>Lược đồ Ai Cập và Lưỡng Hà cổ đại</b> (Bông vẽ khái quát).")}},
  {t:"Làm nông nghiệp bên sông",say:"Khoảng <b>6 000 năm trước</b>, người Ai Cập và Lưỡng Hà đã biết làm ruộng, dùng <b>cái cày</b> và cho bò kéo cày!",
   html:'<ul><li>Họ phát minh ra <b>cái cày</b>, biết dùng sức kéo của động vật để cày ruộng.</li><li>Biết <b>đắp đê, đào hồ</b>, làm kênh mương tưới tiêu.</li><li>Các dòng sông là <b>đường giao thông</b> chính, giúp buôn bán phát triển.</li><li>Nhờ biết khai thác thuận lợi tự nhiên, cư dân hai nơi sớm tạo dựng nền văn minh.</li></ul>',
   fig:function(ph){return ph("canhTac","<b>Người Ai Cập cày ruộng</b> (Bông vẽ).")}},
  {t:"2. Hành trình lập quốc",say:"Khoảng năm <b>3200 TCN</b>, vua <b>Mê-nét</b> thống nhất các công xã, lập ra <b>nhà nước Ai Cập</b>.",
   html:'<ul><li><b>Ai Cập:</b> khoảng 3200 TCN, Mê-nét thống nhất các <b>nôm</b> (công xã). Ai Cập trải qua: Tảo kì vương quốc, Cổ vương quốc, Trung vương quốc, Tân vương quốc, Hậu kì vương quốc. Giữa thế kỉ I TCN bị <b>La Mã</b> xâm lược.</li><li><b>Lưỡng Hà:</b> khoảng thiên niên kỉ IV TCN, người <b>Xu-me</b> lập các thành bang ở hạ lưu hai sông. Sau đó người Ác-cát, Át-xi-ri, Ba-bi-lon… thay nhau làm chủ, đến năm <span class="num">539 TCN</span> bị <b>Ba Tư</b> xâm lược.</li></ul>',
   fig:function(ph){return ph("haiVua","<b>Pha-ra-ông</b> và <b>en-xi</b> (Bông vẽ).")}},
  {t:"Vua có toàn quyền",say:"Vua Ai Cập gọi là <b>pha-ra-ông</b>, vua Lưỡng Hà gọi là <b>en-xi</b>.",
   html:'<ul><li><b>Pha-ra-ông</b> nghĩa là “kẻ ngự trong cung điện”.</li><li><b>En-xi</b> nghĩa là “người đứng đầu”.</li><li>Nhà nước do vua đứng đầu và có toàn quyền gọi là nhà nước <b>quân chủ chuyên chế</b>.</li></ul><div class="note"><strong>Mẹo nhớ:</strong> Ai Cập có “pha-ra-ông”, Lưỡng Hà có “en-xi”. Cả hai đều là vua có toàn quyền.</div>',
   fig:function(ph){return ph("haiVua","Hai vị vua, hai cách gọi.")}},
  {t:"3. Chữ viết và phát minh",say:"Người Ai Cập và Lưỡng Hà có nhiều <b>phát minh</b> còn dùng đến hôm nay: thuỷ lợi, cái cày, <b>bánh xe</b>, chữ viết…",
   html:'<ul><li>Người Ai Cập dùng hình vẽ để diễn đạt ý, gọi là <b>chữ tượng hình</b>. Họ làm giấy từ cây <b>pa-pi-rút</b>.</li><li>Người Lưỡng Hà dùng vật nhọn viết lên đất sét ướt, nét chữ như cái nêm nên gọi là <b>chữ hình nêm</b>.</li><li>Đó là những loại <b>chữ cổ nhất</b> thế giới.</li></ul><div class="note"><strong>Con có biết?</strong> Từ “paper” (giấy) trong tiếng Anh có gốc từ “papyrus”, tên cây pa-pi-rút.</div>',
   fig:function(ph){return ph("banhXe","<b>Bánh xe</b> trên phù điêu Lưỡng Hà (Bông vẽ mô phỏng).")}},
  {t:"Toán học, lịch và ướp xác",say:"Người Ai Cập đếm theo <b>hệ 10</b>, người Lưỡng Hà đếm theo <b>hệ 60</b>. Đồng hồ ngày nay có 60 phút là nhờ người Lưỡng Hà đấy!",
   html:'<ul><li>Ai Cập: làm phép tính theo <b>hệ đếm thập phân</b> (hệ 10).</li><li>Lưỡng Hà: theo <b>hệ đếm 60</b>, tính được diện tích các hình.</li><li>Biết làm <b>lịch</b>: một năm 12 tháng, mỗi tháng 29 hoặc 30 ngày.</li><li>Kĩ thuật <b>ướp xác</b> của người Ai Cập còn nhiều điều bí ẩn.</li></ul>',
   fig:function(ph){return ph("toanLich","<b>Hệ đếm 10 và hệ đếm 60</b> (Bông vẽ).")}},
  {t:"Kì quan của thế giới cổ đại",say:"<b>Kim tự tháp</b>, <b>tượng Nhân sư</b> ở Ai Cập và <b>vườn treo Ba-bi-lon</b> ở Lưỡng Hà đều là kì quan của thế giới cổ đại!",
   html:'<ul><li><b>Kim tự tháp Kê-ốp</b> cao tới <span class="num">147 m</span>, dùng khoảng <b>2,3 triệu</b> tảng đá, mỗi tảng nặng 2,5 đến 4 tấn, xếp chồng lên nhau không cần chất kết dính.</li><li><b>Tượng Nhân sư</b> đứng cạnh kim tự tháp.</li><li><b>Vườn treo Ba-bi-lon</b> ở Lưỡng Hà nổi tiếng với nhiều tầng cây xanh.</li></ul>',
   fig:function(ph){return '<div class="photos2">'+ph("kimTuThap","<b>Kim tự tháp và tượng Nhân sư</b> (mô phỏng).")+ph("vuonTreo","<b>Vườn treo Ba-bi-lon</b> (minh hoạ).")+'</div>'}},
  {t:"Ôn lại cùng Bông",say:"Giỏi quá! Thử trả lời rồi sang tab <b>Thời gian</b> nhé.",
   html:'<p><b>1. Điều kiện tự nhiên giúp gì cho văn minh Ai Cập, Lưỡng Hà?</b></p><p class="hint">Gợi ý: sông lớn bồi đắp phù sa, có nước tưới, là đường giao thông; dân biết làm thuỷ lợi, dùng cày.</p><p><b>2. Kể vài thứ ngày nay vẫn thừa hưởng từ họ.</b></p><p class="hint">Gợi ý: bánh xe, cái cày, lịch 12 tháng, cách chia 60 phút, chữ viết, giấy…</p><p><b>3. Thử viết số theo cách Ai Cập:</b> 124 + 321 = 445. Số 445 có mấy kí hiệu 100, mấy kí hiệu 10, mấy vạch 1?</p><p class="hint">Gợi ý: 4 kí hiệu 100, 4 kí hiệu 10, 5 vạch 1.</p>',
   fig:function(ph){return ph("onTap","Bông chúc mừng con!")}}
 ],
 thoiGian:{
  slots:[{y:"Khoảng 3200 TCN",e:"Mê-nét thống nhất Ai Cập"},{y:"Khoảng 3000 TCN",e:"Người Xu-me lập các thành bang"},{y:"1792 TCN",e:"Vua Ha-mu-ra-bi bắt đầu trị vì Ba-bi-lon"},{y:"539 TCN",e:"Ba Tư xâm lược Lưỡng Hà"},{y:"Giữa TK I TCN",e:"La Mã xâm lược Ai Cập"}],
  thuTu:[{w:"khoảng 6 000 năm trước",e:"Người Ai Cập, Lưỡng Hà biết làm nông nghiệp"},{w:"khoảng 3200 TCN",e:"Nhà nước Ai Cập ra đời"},{w:"khoảng 3000 TCN",e:"Thành bang của người Xu-me hình thành"},{w:"1792 TCN",e:"Bắt đầu thời kì trị vì của vua Ha-mu-ra-bi"},{w:"539 TCN",e:"Lưỡng Hà bị Ba Tư xâm lược"},{w:"giữa TK I TCN",e:"Ai Cập bị La Mã xâm lược"}],
  meo:"Với năm TCN, số càng lớn thì càng xa xưa: 3200 TCN có trước 539 TCN."
 },
 xep:{tab:"Ai Cập hay Lưỡng Hà?",kieu:"nhom",say:"Mỗi thẻ là của <b>Ai Cập</b> hay <b>Lưỡng Hà</b>? Kéo vào đúng giỏ nhé!",
  nhom:[{n:"Ai Cập",d:"sông Nin",c:AC,icon:'<svg viewBox="0 0 56 42"><path d="M6 38 L28 6 L50 38Z" fill="#e2c07e" stroke="#8a6a32"/><path d="M28 6 L50 38 L34 38Z" fill="#b8904a"/></svg>'},
        {n:"Lưỡng Hà",d:"hai sông",c:LH,icon:'<svg viewBox="0 0 56 42"><rect x="8" y="8" width="40" height="28" rx="4" fill="#c9a37a" stroke="#6e4a2a"/><path d="M14 16 l5 2 l-5 2z M24 16 l5 2 l-5 2z M34 16 l5 2 l-5 2z M14 26 l5 2 l-5 2z M24 26 l5 2 l-5 2z" fill="#5a3a1a"/></svg>'}],
  the:[["Sông Nin",0],["Vua gọi là pha-ra-ông",0],["Chữ tượng hình",0],["Giấy pa-pi-rút",0],["Hệ đếm 10",0],["Kim tự tháp",0],["Tượng Nhân sư",0],["Mê-nét thống nhất đất nước",0],
       ["Sông Ơ-phơ-rát, Ti-gơ-rơ",1],["Vua gọi là en-xi",1],["Chữ hình nêm",1],["Viết trên đất sét",1],["Hệ đếm 60",1],["Vườn treo Ba-bi-lon",1],["Người Xu-me",1]],
  dung:"Xếp đúng hết rồi! Con phân biệt giỏi lắm!",
  giaiThich:"<strong>Nhớ nhé:</strong> Ai Cập: sông Nin, pha-ra-ông, chữ tượng hình, hệ 10, kim tự tháp. Lưỡng Hà: hai sông, en-xi, chữ hình nêm, hệ 60, vườn treo Ba-bi-lon."},
 the:[
  ["Ai Cập ở đâu?","Đông Bắc châu Phi, có sông Nin chảy qua.","songNin"],
  ["Lưỡng Hà nghĩa là gì?","Vùng đất giữa hai con sông Ơ-phơ-rát và Ti-gơ-rơ, ở Tây Nam Á.","haiSong"],
  ["Sông Nin dài bao nhiêu?","Khoảng 6 400 km; đoạn qua Ai Cập dài 700 km."],
  ["“Tặng phẩm của sông Nin”","Cách gọi Ai Cập, vì sông Nin mang phù sa và nước tưới."],
  ["Phát minh trong nông nghiệp","Cái cày; dùng sức kéo động vật; đắp đê, đào hồ, làm kênh mương.","canhTac"],
  ["Ai thống nhất Ai Cập?","Vua Mê-nét, khoảng năm 3200 TCN."],
  ["Người lập thành bang đầu tiên ở Lưỡng Hà","Người Xu-me, khoảng thiên niên kỉ IV TCN."],
  ["Pha-ra-ông","Vua Ai Cập, nghĩa là “kẻ ngự trong cung điện”.","haiVua"],
  ["En-xi","Vua Lưỡng Hà, nghĩa là “người đứng đầu”."],
  ["Quân chủ chuyên chế","Nhà nước do vua đứng đầu và có toàn quyền."],
  ["Chữ tượng hình","Chữ của người Ai Cập, dùng hình vẽ để diễn đạt ý.","haiChu"],
  ["Chữ hình nêm","Chữ của người Lưỡng Hà, viết trên đất sét ướt."],
  ["Hệ đếm của Ai Cập và Lưỡng Hà","Ai Cập: hệ 10 (thập phân). Lưỡng Hà: hệ 60.","toanLich"],
  ["Lịch cổ","Một năm 12 tháng, mỗi tháng 29 hoặc 30 ngày."],
  ["Kim tự tháp Kê-ốp","Cao 147 m, dùng khoảng 2,3 triệu tảng đá.","kimTuThap"],
  ["Vườn treo Ba-bi-lon","Kì quan thế giới cổ đại ở Lưỡng Hà.","vuonTreo"]
 ],
 banDo:{ten:"Ai Cập và Lưỡng Hà",M:M,svg:bando,goiY:"Con tìm sông Nin, hai sông của Lưỡng Hà và các thành phố cổ nhé.",
  places:[
   {id:"memphit",n:"Mem-phít",x:pl.memphit[0],y:pl.memphit[1],r:16,i:"Thành phố cổ của Ai Cập, gần châu thổ sông Nin."},
   {id:"ghiza",n:"Ghi-za",x:pl.ghiza[0],y:pl.ghiza[1],r:14,i:"Nơi có kim tự tháp và tượng Nhân sư.",img:"kimTuThap",cap:"Kim tự tháp"},
   {id:"theb",n:"The-bơ",x:pl.theb[0],y:pl.theb[1],r:16,i:"Thành phố cổ ở thượng lưu sông Nin."},
   {id:"babilon",n:"Ba-bi-lon",x:pl.babilon[0],y:pl.babilon[1],r:16,i:"Thành phố nổi tiếng của Lưỡng Hà, có vườn treo.",img:"vuonTreo",cap:"Vườn treo Ba-bi-lon"},
   {id:"ur",n:"U-rơ",x:pl.ur[0],y:pl.ur[1],r:14,i:"Thành bang cổ của người Xu-me ở hạ lưu."},
   {id:"nin",n:"Sông Nin",x:P(32.6,24.6)[0],y:P(32.6,24.6)[1],r:22,i:"Con sông dài khoảng 6 400 km, “mẹ” của văn minh Ai Cập.",img:"songNin",cap:"Sông Nin"},
   {id:"euph",n:"Sông Ơ-phơ-rát",x:P(41.6,34.2)[0],y:P(41.6,34.2)[1],r:22,i:"Một trong hai con sông của Lưỡng Hà."},
   {id:"tigro",n:"Sông Ti-gơ-rơ",x:P(44.0,35.2)[0],y:P(44.0,35.2)[1],r:22,i:"Con sông thứ hai của Lưỡng Hà."},
   {id:"dth",n:"Địa Trung Hải",x:pl.dtrunghai[0],y:pl.dtrunghai[1],r:40,i:"Biển lớn ở phía bắc Ai Cập."},
   {id:"vinhbatu",n:"Vịnh Ba Tư",x:pl.vinhbatu[0],y:pl.vinhbatu[1],r:30,i:"Hai sông của Lưỡng Hà đổ ra vịnh này."}
  ]},
 doSo:[
  ["Sông Nin dài khoảng bao nhiêu ki-lô-mét?",6400,"km"],
  ["Đoạn sông Nin chảy qua Ai Cập dài bao nhiêu ki-lô-mét?",700,"km"],
  ["Mê-nét thống nhất Ai Cập khoảng năm bao nhiêu TCN?",3200,"TCN"],
  ["Lưỡng Hà bị Ba Tư xâm lược năm bao nhiêu TCN?",539,"TCN"],
  ["Kim tự tháp Kê-ốp cao bao nhiêu mét?",147,"m"],
  ["Người Lưỡng Hà dùng hệ đếm bao nhiêu?",60,""],
  ["Lịch cổ: một năm có bao nhiêu tháng?",12,"tháng"],
  ["Người Ai Cập, Lưỡng Hà biết làm nông nghiệp khoảng bao nhiêu năm trước?",6000,"năm"]
 ],
 tracNghiem:[
  ["IMG:kimTuThap|Công trình này ở đâu?","Ai Cập","Lưỡng Hà","Ấn Độ","Trung Quốc"],
  ["IMG:haiChu|Chữ khắc trên đất sét ướt của người Lưỡng Hà gọi là gì?","Chữ hình nêm","Chữ tượng hình","Chữ Phạn","Giáp cốt văn"],
  ["IMG:vuonTreo|Vườn treo Ba-bi-lon thuộc nền văn minh nào?","Lưỡng Hà","Ai Cập","Hy Lạp","La Mã"],
  ["Văn minh Ai Cập hình thành chủ yếu ở lưu vực sông nào?","Sông Nin","Sông Ấn và sông Hằng","Sông Hoàng Hà","Sông Ơ-phơ-rát và Ti-gơ-rơ"],
  ["Lưỡng Hà là vùng đất giữa hai con sông nào?","Ơ-phơ-rát và Ti-gơ-rơ","Ấn và Hằng","Hoàng Hà và Trường Giang","Nin và Ấn"],
  ["Vua Ai Cập được gọi là gì?","Pha-ra-ông","En-xi","Hoàng đế","Lạc vương"],
  ["Ai thống nhất các nôm, lập nhà nước Ai Cập?","Mê-nét","Ha-mu-ra-bi","Tần Thuỷ Hoàng","A-sô-ca"],
  ["Người Lưỡng Hà đếm theo hệ nào?","Hệ 60","Hệ 10","Hệ 2","Hệ 12"],
  ["Nhà nước do vua đứng đầu và có toàn quyền gọi là gì?","Quân chủ chuyên chế","Dân chủ chủ nô","Cộng hoà","Thành bang"],
  ["Người Ai Cập làm giấy từ cây gì?","Cây pa-pi-rút","Cây tre","Cây dâu","Cây mật hương"],
  ["Năm 539 TCN, Lưỡng Hà bị nước nào xâm lược?","Ba Tư","La Mã","Hy Lạp","Ai Cập"],
  ["Phát minh nào của người Lưỡng Hà được khắc trên phù điêu?","Bánh xe","La bàn","Thuốc súng","Kĩ thuật in"]
 ],
 yTuongVe:["Vẽ kim tự tháp và tượng Nhân sư","Vẽ tên con bằng kí hiệu tượng hình tự nghĩ","Vẽ vườn treo nhiều tầng cây","Vẽ Bông chèo thuyền trên sông Nin","Vẽ đồng hồ 60 phút"]
});
})();
