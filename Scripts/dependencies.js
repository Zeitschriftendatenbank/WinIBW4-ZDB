var WinIBWPlugins = typeof WinIBWPlugins === 'undefined' ? [] : WinIBWPlugins;

WinIBWPlugins.push({
    id: 'zdb',
    requires: [{ id: 'misc' }, { id: 'notify' }, { id: 'o' }, { id: 'set' }],
    isReady: function () {
        return typeof ZDB !== 'undefined' && ZDB !== null &&
            typeof ZDB.getZDB === 'function' &&
            typeof zdb_Datensatzkopie === 'function' &&
            typeof zdb_EZB === 'function' &&
            typeof zdb_AutomatischeSuchBox === 'function';
    }
});
