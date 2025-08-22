function main(s) {
    let L = 0;
    let R = 1e6;
    
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        let newL;
        let newR;
        
        if (c === 'L') {
            newL = Math.min(L + 1, R + 2);
            newR = Math.min(L + 1, R);
        } else if (c === 'R') {
            newL = Math.min(L, R + 1);
            newR = Math.min(L + 2, R + 1);
        } else {
            newL = Math.min(L + 1, R + 2);
            newR = Math.min(L + 2, R + 1);
        }
        
        L = newL;
        R = newR;
    }
    
    console.log(Math.min(L + 1, R));
}

main("LLBLRRBRL");