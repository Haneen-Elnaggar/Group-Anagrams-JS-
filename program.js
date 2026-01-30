var groupAnagrams = function(strs) {
    const map = new Map();
    strs.forEach(value =>{
        const key = value.split('').sort().join('');
        if(!( map.has(key) )){
            map.set(key ,[])
        }
        map.get(key).push(value)
    });

    return Array.from(map.values());
};
