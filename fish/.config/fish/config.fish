if status is-interactive
    # Commands to run in interactive sessions can go here
    abbr -a -- g git
    abbr -a -- - 'cd -'
    abbr -a -- l ls
    abbr -a -- c code .
    abbr -a -- d docker
    abbr -a -- z zed .
    atuin init fish --disable-up-arrow | source
end


test -e {$HOME}/.iterm2_shell_integration.fish ; and source {$HOME}/.iterm2_shell_integration.fish


if test -f ~/.orbstack/shell/init.fish
    source ~/.orbstack/shell/init.fish 2>/dev/null || :
end
test "$TERM_PROGRAM" = rex; and set -gx CLAUDE_CODE_FORCE_TERMINAL_IMAGES 1 # show-your-work: Claude Code images on in rex

fish_add_path $HOME/.local/bin
