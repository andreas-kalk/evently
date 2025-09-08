import {
    FormatBold as BoldIcon,
    FormatListBulleted as BulletListIcon,
    Code as CodeIcon,
    FormatItalic as ItalicIcon,
    Link as LinkIcon,
    FormatListNumbered as NumberListIcon,
    FormatQuote as QuoteIcon,
    FormatUnderlined as UnderlineIcon
} from '@mui/icons-material';
import { Box, Divider, IconButton, Toolbar } from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';

interface RichTextEditorProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    minHeight?: number;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
    value,
    onChange,
    placeholder = 'Geben Sie Ihre Beschreibung ein...',
    minHeight = 200
}) => {
    const editorRef = useRef<HTMLDivElement>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [currentTab, setCurrentTab] = useState(0);

    // Initialize content
    useEffect(() => {
        if (editorRef.current && editorRef.current.innerHTML !== value) {
            editorRef.current.innerHTML = value || '';
        }
    }, [value]);

    const handleInput = useCallback(() => {
        if (editorRef.current) {
            const content = editorRef.current.innerHTML;
            onChange(content);
        }
    }, [onChange]);

    const executeCommand = (command: string, value?: string) => {
        document.execCommand(command, false, value);
        editorRef.current?.focus();
        handleInput();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        // Handle common keyboard shortcuts
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case 'b':
                    e.preventDefault();
                    executeCommand('bold');
                    break;
                case 'i':
                    e.preventDefault();
                    executeCommand('italic');
                    break;
                case 'u':
                    e.preventDefault();
                    executeCommand('underline');
                    break;
            }
        }
    };

    const isCommandActive = (command: string): boolean => {
        return document.queryCommandState(command);
    };

    const ToolbarButton = ({ command, icon: Icon, title }: { command: string; icon: React.ElementType; title: string }) => (
        <IconButton
            size="small"
            onClick={() => executeCommand(command)}
            sx={{
                bgcolor: isCommandActive(command) ? 'primary.light' : 'transparent',
                color: isCommandActive(command) ? 'primary.main' : 'text.secondary',
                '&:hover': {
                    bgcolor: 'action.hover',
                }
            }}
            title={title}
        >
            <Icon fontSize="small" />
        </IconButton>
    );

    return (
        <Box
            sx={{
                border: '1px solid',
                borderColor: isFocused ? 'primary.main' : 'grey.300',
                borderRadius: 1,
                overflow: 'hidden',
                transition: 'border-color 0.2s ease',
                '&:hover': {
                    borderColor: isFocused ? 'primary.main' : 'grey.400',
                }
            }}
        >
            {currentTab === 0 ? (
                <>
                    {/* Toolbar */}
                    <Toolbar
                        variant="dense"
                        sx={{
                            bgcolor: 'grey.50',
                            borderBottom: '1px solid',
                            borderColor: 'grey.200',
                            minHeight: 48,
                            px: 1,
                            gap: 0.5
                        }}
                    >
                        <ToolbarButton command="bold" icon={BoldIcon} title="Fett (Ctrl+B)" />
                        <ToolbarButton command="italic" icon={ItalicIcon} title="Kursiv (Ctrl+I)" />
                        <ToolbarButton command="underline" icon={UnderlineIcon} title="Unterstrichen (Ctrl+U)" />

                        <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

                        <ToolbarButton command="insertUnorderedList" icon={BulletListIcon} title="Aufzählung" />
                        <ToolbarButton command="insertOrderedList" icon={NumberListIcon} title="Nummerierung" />

                        <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

                        <IconButton
                            size="small"
                            onClick={() => {
                                const url = prompt('Link URL eingeben:');
                                if (url) executeCommand('createLink', url);
                            }}
                            title="Link einfügen"
                            sx={{ color: 'text.secondary' }}
                        >
                            <LinkIcon fontSize="small" />
                        </IconButton>

                        <ToolbarButton command="formatBlock" icon={QuoteIcon} title="Zitat" />

                        <IconButton
                            size="small"
                            onClick={() => executeCommand('formatBlock', '<pre>')}
                            title="Code Block"
                            sx={{ color: 'text.secondary' }}
                        >
                            <CodeIcon fontSize="small" />
                        </IconButton>
                    </Toolbar>

                    {/* Editor Content */}
                    <Box
                        ref={editorRef}
                        contentEditable
                        suppressContentEditableWarning
                        onInput={handleInput}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        onKeyDown={handleKeyDown}
                        sx={{
                            minHeight: minHeight,
                            p: 2,
                            outline: 'none',
                            fontSize: '0.875rem',
                            lineHeight: 1.5,
                            color: 'text.primary',
                            fontFamily: 'inherit',
                            '&:empty::before': {
                                content: `"${placeholder}"`,
                                color: 'text.disabled',
                                fontStyle: 'italic'
                            },
                            '& p': {
                                margin: '0 0 8px 0',
                                '&:last-child': {
                                    marginBottom: 0
                                }
                            },
                            '& ul, & ol': {
                                margin: '8px 0',
                                paddingLeft: '24px'
                            },
                            '& li': {
                                marginBottom: '4px'
                            },
                            '& blockquote': {
                                margin: '8px 0',
                                paddingLeft: '16px',
                                borderLeft: '4px solid',
                                borderColor: 'grey.300',
                                fontStyle: 'italic',
                                color: 'text.secondary'
                            },
                            '& pre': {
                                backgroundColor: 'grey.100',
                                padding: '12px',
                                borderRadius: '4px',
                                fontFamily: 'monospace',
                                fontSize: '0.8rem',
                                overflow: 'auto',
                                margin: '8px 0'
                            },
                            '& a': {
                                color: 'primary.main',
                                textDecoration: 'underline',
                                '&:hover': {
                                    textDecoration: 'none'
                                }
                            },
                            '& strong': {
                                fontWeight: 600
                            }
                        }}
                    />
                </>
            ) : (
                /* Preview Content */
                <Box
                    sx={{
                        minHeight: minHeight + 48, // Include toolbar height
                        p: 2,
                        fontSize: '0.875rem',
                        lineHeight: 1.5,
                        color: 'text.primary',
                        bgcolor: 'grey.25',
                        '& p': {
                            margin: '0 0 8px 0',
                            '&:last-child': {
                                marginBottom: 0
                            }
                        },
                        '& ul, & ol': {
                            margin: '8px 0',
                            paddingLeft: '24px'
                        },
                        '& li': {
                            marginBottom: '4px'
                        },
                        '& blockquote': {
                            margin: '8px 0',
                            paddingLeft: '16px',
                            borderLeft: '4px solid',
                            borderColor: 'grey.300',
                            fontStyle: 'italic',
                            color: 'text.secondary'
                        },
                        '& pre': {
                            backgroundColor: 'grey.100',
                            padding: '12px',
                            borderRadius: '4px',
                            fontFamily: 'monospace',
                            fontSize: '0.8rem',
                            overflow: 'auto',
                            margin: '8px 0'
                        },
                        '& a': {
                            color: 'primary.main',
                            textDecoration: 'underline',
                            '&:hover': {
                                textDecoration: 'none'
                            }
                        },
                        '& strong': {
                            fontWeight: 600
                        }
                    }}
                    dangerouslySetInnerHTML={{ __html: value || '<em style="color: #999;">Keine Inhalte zum Anzeigen...</em>' }}
                />
            )}
        </Box>
    );
};
