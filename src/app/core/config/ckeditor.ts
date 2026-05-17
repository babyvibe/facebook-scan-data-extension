/**
 * Cấu hình mặc định ckeditor
 */
export const ckeditorConfigFull = {
    toolbar: {
        items: [
            'undo', 'redo', '|',
            'heading', '|',
            'bold', 'italic', 'underline', 'strikethrough', 'blockQuote', '|',

            'alignment:left', 'alignment:right', 'alignment:center', 'alignment:justify', 'fontSize', 'fontBackgroundColor', 'fontColor',
            {
                label: 'Formatting',
                icon: 'text',
                items: ['subscript', 'superscript' ]
            },
            'removeFormat', '|',

            'bulletedList', 'numberedList', 'outdent', 'indent', '|',
            'link', 'imageUpload', 'insertTable', 'mediaEmbed', 'horizontalLine', '|',
            'codeBlock', 'sourceEditing'
        ],
        shouldNotGroupWhenFull: true
    },
    language: 'en',
    heading: {
        options: [
            {model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph'},
            {model: 'heading1', view: 'h1', title: 'H1', class: 'ck-heading_heading1'},
            {model: 'heading2', view: 'h2', title: 'H2', class: 'ck-heading_heading2'},
            {model: 'heading3', view: 'h3', title: 'H3', class: 'ck-heading_heading3'},
            {model: 'heading4', view: 'h4', title: 'H4', class: 'ck-heading_heading4'},
            {model: 'heading5', view: 'h5', title: 'H5', class: 'ck-heading_heading5'},
            {model: 'heading6', view: 'h6', title: 'H6', class: 'ck-heading_heading6'}
        ]
    },
    fontSize: {
        options: [
            'default',
            10,
            11,
            12,
            13,
            14,
            16,
            18,
            20,
            22,
            24,
            26,
            28,
        ]
    },
    image: {
        resizeUnit: 'px',
        toolbar: [
            'imageStyle:alignBlockLeft',
            'imageStyle:block',
            'imageStyle:alignBlockRight',
            'imageStyle:alignLeft',
            'imageStyle:alignRight',
            '|',
            'linkImage',
            'toggleImageCaption',
            'imageTextAlternative'
        ]
    },
    mediaEmbed: {
        previewsInData: true,
        removeProviders: ['dailymotion', 'spotify', 'vimeo', 'instagram', 'twitter', 'googleMaps', 'flickr', 'facebook']
    },
    link: {
        // Thêm options mở link sang new tab.
        decorators: {
            openInNewTab: {
                mode: 'manual',
                label: 'Open link in new tab',
                attributes: {
                    target: '_blank',
                    rel: 'noopener noreferrer'
                }
            }
        }
    },
    table: {
        contentToolbar: [
            'tableColumn',
            'tableRow',
            'mergeTableCells',
            'tableCellProperties'
        ]
    }
};
