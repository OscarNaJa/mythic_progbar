client_script "@bt_defender/module/client.lua"

-- NC PROTECT+
  
fx_version 'adamant'

game 'gta5'

ui_page('html/index.html') 

client_scripts {
    'client/main.lua'
}

shared_script {
    -- '@es_extended/imports.lua',
}

files {
    'html/index.html',
    'html/css/style.css',
    'html/js/script.js'
}

exports {
    'Progress',
    'ProgressWithStartEvent',
    'ProgressWithTickEvent',
    'ProgressWithStartAndTick',
    'isDoingAction'
}

lua54 'yes'